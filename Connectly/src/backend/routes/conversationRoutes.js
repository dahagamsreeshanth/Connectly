
import express from "express";
import mongoose from "mongoose";
import Conversation from "../models/conversation.js";
import User from "../models/User.js";
import authMiddleware from "../middlewares/Auth.js";

const router = express.Router();

router.post("/personal", authMiddleware, async (req, res) => {
    try {
        const { userId } = req.body;

        const currentUserId = req.user.id;

        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        if (currentUserId === userId) {
            return res.status(400).json({
                message: "Cannot create conversation with yourself"
            });
        }

        const userExists = await User.findById(userId);

        if (!userExists) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const existingConversation = await Conversation.findOne({
            type: "personal",
            participants: {
                $all: [currentUserId, userId],
                $size: 2
            }
        });

        if (existingConversation) {
            return res.status(200).json({
                message: "Conversation already exists",
                conversation: existingConversation
            });
        }

        const conversation = await Conversation.create({
            type: "personal",
            participants: [currentUserId, userId]
        });

        return res.status(201).json({
            message: "Personal conversation created",
            conversation
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;

        const conversations = await Conversation.find({
            participants: userId
        })
        .populate("participants", "username email")
        .sort({ updatedAt: -1 });

        return res.status(200).json({
            message: "Conversations fetched successfully",
            conversations
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});




export default router;
