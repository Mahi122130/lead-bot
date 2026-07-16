import mongoose from "mongoose";
import dotenv from "dotenv";

import { AdminModel } 
from "../src/modules/admins/models/Admin.model";


dotenv.config();



async function createAdmin(){


    try {


        await mongoose.connect(
            process.env.MONGODB_URI!
        );


        console.log(
            "MongoDB connected"
        );



        const admin =
        await AdminModel.create({

            telegramId: 5740309602,

            name:"Mahelet",

            role:"SUPER_ADMIN",

            isActive:true

        });



        console.log(
            "Admin created:",
            admin
        );



        process.exit(0);



    } catch(error){


        console.error(
            error
        );


        process.exit(1);

    }


}



createAdmin();