import { Scenes } 
from "telegraf";



import { BotContext }
from "../../../infrasatructure/telegram/telegram.context";



import { UserRepository }
from "../repositories/User.repository";





const userRepository =
new UserRepository();







export const registrationScene =

new Scenes.WizardScene<BotContext>(


"REGISTRATION_SCENE",







// =============================
// STEP 1
// FULL NAME
// =============================


async(ctx)=>{


(ctx.wizard.state as any).data = {


    telegramId:
    ctx.from?.id,


    telegramUsername:
    ctx.from?.username,


    registrationDate:
    new Date(),


    completedDays:
    [],


    currentDay:
    1


};




await ctx.reply(

"Please enter your full name:"

);



return ctx.wizard.next();


},







// =============================
// STEP 2
// EMAIL
// =============================


async(ctx)=>{


if(
!ctx.message ||
!("text" in ctx.message)
){


await ctx.reply(
"Please send text only."
);


return;


}




(ctx.wizard.state as any)
.data
.fullName =

ctx.message.text;





await ctx.reply(

"Please enter your email:"

);



return ctx.wizard.next();


},







// =============================
// STEP 3
// PHONE
// =============================


async(ctx)=>{


if(
!ctx.message ||
!("text" in ctx.message)
){


await ctx.reply(
"Please send text only."
);


return;


}





(ctx.wizard.state as any)
.data
.email =

ctx.message.text;






await ctx.reply(

"Please enter your phone number:"

);



return ctx.wizard.next();


},







// =============================
// STEP 4
// WHATSAPP
// =============================


async(ctx)=>{


if(
!ctx.message ||
!("text" in ctx.message)
){


await ctx.reply(
"Please send text only."
);


return;


}





(ctx.wizard.state as any)
.data
.phone =

ctx.message.text;







await ctx.reply(

"Please enter your WhatsApp number:"

);



return ctx.wizard.next();


},







// =============================
// STEP 5
// SAVE USER
// =============================


async(ctx)=>{


if(
!ctx.message ||
!("text" in ctx.message)
){


await ctx.reply(
"Please send text only."
);


return;


}






(ctx.wizard.state as any)
.data
.whatsapp =

ctx.message.text;







const user =

await userRepository.create(

(ctx.wizard.state as any)
.data

);








await ctx.reply(

`
✅ Registration completed!


Welcome ${user.fullName} 🏠


Your Real Estate Training Account is ready.


Use:

/dashboard


to start learning.

`

);







await ctx.scene.leave();



}

);