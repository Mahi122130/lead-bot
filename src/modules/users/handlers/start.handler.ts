import { BotContext } 
from "../../../infrasatructure/telegram/telegram.context";

import { UserService } 
from "../services/User.service";


const userService = new UserService();



export async function startHandler(
    ctx: BotContext
){

    const telegramId = ctx.from?.id;


    const telegramUsername =
        ctx.from?.username;



    if(!telegramId){

        await ctx.reply(
            "Unable to identify your Telegram account."
        );

        return;

    }



    const result =
        await userService.findOrCreateUser({

            telegramId,

            telegramUsername

        });



    if(result.exists){


        await ctx.reply(
`
👋 Welcome back!

🏠 Real Estate Training Dashboard


📚 Day 1 ✅
🔒 Day 2
🔒 Day 3
🔒 Day 4
🔒 Day 5
🔒 Day 6
🔒 Day 7
`
        );


        return;

    }



    await ctx.scene.enter(
        "REGISTRATION_SCENE"
    );

}