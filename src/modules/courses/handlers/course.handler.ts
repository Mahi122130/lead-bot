import { BotContext }
from "../../../infrasatructure/telegram/telegram.context";

import { CourseService }
from "../services/Course.service";

import { UserModel }
from "../../users/models/User.model";


const courseService =
new CourseService();



export async function courseHandler(
    ctx: BotContext,
    next: () => Promise<void>
) {


    await ctx.answerCbQuery();



    if (
        !ctx.callbackQuery ||
        !("data" in ctx.callbackQuery)
    ) {

        return;

    }



    const day =
    Number(
        ctx.callbackQuery.data.replace(
            "DAY_",
            ""
        )
    );





    // ==========================
    // FIND CUSTOMER
    // ==========================


    const user =
    await UserModel.findOne({

        telegramId:
        ctx.from?.id

    });



    if(!user){


        await ctx.reply(
`
❌ Account not found.

Please use /start to create your account.
`
        );


        return;

    }





    // ==========================
    // CALCULATE AVAILABLE DAY
    // ==========================


    const today =
    new Date();



    const registrationDate =
    new Date(
        user.createdAt
    );



    const daysSinceRegistration =
    Math.floor(

        (
            today.getTime()
            -
            registrationDate.getTime()

        )
        /
        (
            1000 *
            60 *
            60 *
            24
        )

    );



    const unlockedDay =
    Math.min(
        daysSinceRegistration + 1,
        7
    );







    // ==========================
    // PREMIUM CONTENT LOCK
    // ==========================


    if(day > unlockedDay){



        const remainingDays =
        day - unlockedDay;



        await ctx.reply(

`
🔒 Day ${day} is coming soon.


🏡 Continue Your Real Estate Journey


We carefully release new real estate insights step by step to help you:


✅ Understand valuable property opportunities

✅ Make smarter real estate decisions

✅ Learn important market strategies


📚 Your current available guide:

Day ${unlockedDay}


⏳ Your next exclusive guide will be available in ${remainingDays} day${remainingDays > 1 ? "s" : ""}.


Stay connected — your next real estate opportunity is waiting for you. 🏠
`

        );


        return;

    }








    // ==========================
    // FIND DOCUMENT
    // ==========================


    const course =
    await courseService.getDay(
        day
    );



    if(!course){


        await ctx.reply(

`
📚 Day ${day} Content


Our team is preparing this real estate guide for you.


Please check back soon.
`

        );


        return;

    }







    // ==========================
    // CHECK FILE
    // ==========================


    if(!course.telegramFileId){


        await ctx.reply(
`
❌ The content file is currently unavailable.

Our team will update it soon.
`
        );


        return;

    }







    // ==========================
    // UPDATE CUSTOMER ACTIVITY
    // ==========================


    await UserModel.updateOne(

        {
            _id:user._id
        },

        {
            lastActive:
            new Date()
        }

    );








    // ==========================
    // SEND REAL ESTATE GUIDE
    // ==========================


    await ctx.replyWithDocument(

        course.telegramFileId,

        {


            caption:

`
🏡 ${course.title}


Welcome to today's real estate insight.


This guide is designed to help you understand the market better and make more informed property decisions.


Enjoy your training experience. 🏠
`

        }

    );


}