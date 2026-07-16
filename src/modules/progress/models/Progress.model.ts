import { Schema, model, Document } from "mongoose";


export interface IProgress extends Document {

    userId:Schema.Types.ObjectId;

    currentDay:number;

    completedDays:number[];

    lastAccessedDay:number;

    createdAt:Date;

    updatedAt:Date;

}



const ProgressSchema =
new Schema<IProgress>(

{

    userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true,
        index:true
    },


    currentDay:{
        type:Number,
        default:1
    },


    completedDays:{
        type:[Number],
        default:[]
    },


    lastAccessedDay:{
        type:Number,
        default:1
    }

},

{
    timestamps:true
}

);



export const ProgressModel =
model<IProgress>(
    "Progress",
    ProgressSchema
);