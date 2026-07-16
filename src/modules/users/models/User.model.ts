import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {

    telegramId: number;

    telegramUsername?: string;

    fullName: string;

    email: string;

    phone: string;

    whatsapp: string;

    status:
        | "ACTIVE"
        | "BLOCKED"
        | "COMPLETED";

    currentDay: number;

    lastActive: Date;

    createdAt: Date;

    updatedAt: Date;

}

const UserSchema = new Schema<IUser>(

{

    telegramId: {
        type: Number,
        required: true,
        unique: true,
        index: true
    },

    telegramUsername: {
        type: String
    },

    fullName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    whatsapp: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: [
            "ACTIVE",
            "BLOCKED",
            "COMPLETED"
        ],
        default: "ACTIVE"
    },

    currentDay: {
        type: Number,
        default: 1
    },

    lastActive: {
        type: Date,
        default: Date.now
    }

},

{
    timestamps: true
}

);

export const UserModel = model<IUser>(
    "User",
    UserSchema
);