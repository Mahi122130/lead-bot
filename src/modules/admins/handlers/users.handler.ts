import {
    BotContext
}
from "../../../infrasatructure/telegram/telegram.context";


import {
    AdminUserService
}
from "../services/admin.user.service";



const service =
new AdminUserService();





export async function usersHandler(
ctx:BotContext
){



const users =
await service.getUsers();



const total =
users.length;



if(total === 0){


await ctx.reply(
"No registered customers yet."
);


return;

}







let message =

`
👥 Registered Customers

Total: ${total}

`;






users.forEach(
(user,index)=>{


message +=

`

━━━━━━━━━━━━━━

${index+1}. ${user.fullName}

📧 Email:
${user.email}

📱 Phone:
${user.phone}

💬 WhatsApp:
${user.whatsapp}

🆔 Telegram ID:
${user.telegramId}

👤 Username:
${user.telegramUsername || "N/A"}

📅 Joined:
${user.createdAt.toDateString()}

`;



});






await ctx.reply(message);



}