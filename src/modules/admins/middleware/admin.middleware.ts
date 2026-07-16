import { BotContext }
from "../../../infrasatructure/telegram/telegram.context";


import {
    AdminService
}
from "../services/Admin.service";



const adminService =
new AdminService();




export async function adminMiddleware(
ctx:BotContext,
next:any
){


const telegramId =
ctx.from?.id;



if(!telegramId){

return;

}




const allowed =
await adminService.isAdmin(
    telegramId
);




if(!allowed){


await ctx.reply(
"❌ You are not authorized."
);


return;

}



return next();

}