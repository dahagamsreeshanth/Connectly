import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema({

    type: {
        type: String,
        enum: ["personal", "group"],
        required: true
    },

    name: {
        type: String,
        default: null
    },

    participants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }],

    admins: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, { timestamps: true });

const Conversation = mongoose.model(
    "Conversation",
    conversationSchema
);

export default Conversation;