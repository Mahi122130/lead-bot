import {
    Schema,
    model,
    Document
} from "mongoose";


export interface ICourseDay extends Document {


    dayNumber:number;


    title:string;


    description?:string;


    telegramFileId:string;


    documentType:
    "PDF" |
    "DOCX" |
    "PPTX" |
    "XLSX";


    uploadedBy:number;


    isActive:boolean;


    createdAt:Date;


    updatedAt:Date;

}



const CourseDaySchema =
new Schema<ICourseDay>(


{

dayNumber:{

    type:Number,

    required:true,

    unique:true,

    index:true

},



title:{

    type:String,

    required:true

},



description:{

    type:String

},



telegramFileId:{

    type:String,

    required:true

},



documentType:{

    type:String,

    enum:[
        "PDF",
        "DOCX",
        "PPTX",
        "XLSX"
    ],

    required:true

},



uploadedBy:{

    type:Number,

    required:true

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



export const CourseDayModel =
model<ICourseDay>(
"CourseDay",
CourseDaySchema
);