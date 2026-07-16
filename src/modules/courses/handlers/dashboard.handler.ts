import { BotContext }
from "../../../infrasatructure/telegram/telegram.context";


import {
    UserModel
}
from "../../users/models/User.model";


import {
    UnlockService
}
from "../services/Unlock.service";




const unlockService =
new UnlockService();






export async function dashboardHandler(
    ctx: BotContext
){



    const telegramId =
    ctx.from?.id;



    if(!telegramId){


        await ctx.reply(
            "Unable to identify your Telegram account."
        );


        return;

    }







    const user =
    await UserModel.findOne({

        telegramId

    });







    if(!user){


        await ctx.reply(
`
❌ Account not found.

Please use /start to register.
`
        );


        return;

    }








    // Check registration date

    const registrationDate =
    (user as { registrationDate?: Date }).registrationDate
    || user.createdAt;









    const buttons = [];







    for(
        let day = 1;
        day <= 7;
        day++
    ){






        const unlocked =
        unlockService.isDayUnlocked(

            registrationDate,

            day

        );







        buttons.push([

            {

                text:

                unlocked

                ?

                `📚 Day ${day}`

                :

                `🔒 Day ${day}`,





                callback_data:

                unlocked

                ?

                `DAY_${day}`

                :

                `LOCKED_${day}`


            }

        ]);



    }









    await ctx.reply(


`
🏠 Real Estate Sales Training


Welcome ${user.fullName} 👋


Your Training Progress:

`,


{


reply_markup:{


inline_keyboard:buttons


}



}



);



}