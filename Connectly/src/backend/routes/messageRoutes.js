import express from "express";
import mongoose from "mongoose";
import Message from "../models/message.js";
import Conversation from "../models/conversation.js";
import authMiddleware from "../middlewares/Auth.js";

const router = express.Router();


router.post("/", authMiddleware, async (req, res) => {
    try {
        const { conversationId, content } = req.body;
        const senderId = req.user.id;

        if (!conversationId || !content) {
            return res.status(400).json({
                message: "Conversation ID and content are required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(conversationId)) {
            return res.status(400).json({
                message: "Invalid conversation ID"
            });
        }

        const conversation = await Conversation.findOne({
            _id: conversationId,
            participants: senderId
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        const message = await Message.create({
            conversation: conversationId,
            sender: senderId,
            content
        });

        await Conversation.findByIdAndUpdate(conversationId, {
            updatedAt: new Date()
        });

        return res.status(201).json({
            message: "Message sent successfully",
            data: message
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});


router.get("/:conversationId", authMiddleware, async (req, res) => {
    try {
        const { conversationId } = req.params;
        const userId = req.user.id;

        if (!mongoose.Types.ObjectId.isValid(conversationId)) {
            return res.status(400).json({
                message: "Invalid conversation ID"
            });
        }

        const conversation = await Conversation.findOne({
            _id: conversationId,
            participants: userId
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        const messages = await Message.find({
            conversation: conversationId
        })
        .populate("sender", "name email")
        .sort({ createdAt: 1 });

        return res.status(200).json({
            message: "Messages fetched successfully",
            messages
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});



export default router;