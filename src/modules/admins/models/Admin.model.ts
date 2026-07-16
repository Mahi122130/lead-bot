import {
    Schema,
    model,
    Document
} from "mongoose";



export interface IAdmin extends Document {


    telegramId:number;


    name:string;


    role:
    "SUPER_ADMIN"
    |
    "ADMIN";


    isActive:boolean;


    createdAt:Date;


    updatedAt:Date;

}




const AdminSchema =
new Schema<IAdmin>(


{

telegramId:{

    type:Number,

    required:true,

    unique:true,

    index:true

},


name:{

    type:String,

    required:true

},


role:{

    type:String,

    enum:[
        "SUPER_ADMIN",
        "ADMIN"
    ],

    default:"ADMIN"

},


isActive:{

    type:Boolean,

    default:true

}


},

{
timestamps:true
}


);



export const AdminModel =
model<IAdmin>(
    "Admin",
    AdminSchema
);