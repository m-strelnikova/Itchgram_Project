import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import Message from "./models/Message.js";
import Notification from "./models/Notification.js";

let ioInstance = null;

export function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true
    }
  });

  
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) {
        return next(new Error("Authentication error"));
      }

      const secret = process.env.JWT_SECRET || "your_jwt_secret";
      const decoded = jwt.verify(token, secret);

      socket.userId = decoded.userId || decoded.id;
      if (!socket.userId) {
        return next(new Error("Invalid token payload"));
      }

      next();
    } catch {
      next(new Error("Invalid token"));
    }
  });


  io.on("connection", (socket) => {
    const userId = socket.userId.toString();

    // Adding socet to the "room" with user ID to do the events target
    socket.join(userId);
    console.log(`Socket connected: user ${userId}`);

    socket.on("send_message", async ({ recipientId, text }, callback) => {
      try {
        const cleanText = String(text || "").trim();
        const targetId = String(recipientId || "").trim();

        if (!targetId || !cleanText) {
          return callback?.({ ok: false, error: "Invalid message payload" });
        }

        const savedMessage = await Message.create({
          sender: userId,
          recipient: targetId,
          text: cleanText
        });

        const populatedMessage = await Message.findById(savedMessage._id)
          .populate("sender", "_id username profileImage")
          .populate("recipient", "_id username profileImage");

        // Send the message both sender and recepient
        io.to(targetId).emit("new_message", populatedMessage);
        io.to(userId).emit("new_message", populatedMessage);

        if (targetId !== userId) {
          const createdNotif = await Notification.create({
            recipient: targetId,
            sender: userId,
            type: "message",
            post: null
          });

          const populatedNotif = await Notification.findById(createdNotif._id)
            .populate("sender", "username fullName profileImage")
            .populate("post", "imageUrl");

          io.to(targetId).emit("new_notification", populatedNotif);
        }

        callback?.({ ok: true, message: populatedMessage });
      } catch (error) {
        console.error("Socket send_message error:", error);
        callback?.({ ok: false, error: "Failed to send message" });
      }
    });

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: user ${userId}`);
    });
  });

  ioInstance = io;
  return io;
}

export function getIO() {
  return ioInstance;
}
