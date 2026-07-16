import { BotContext }
from "../../../infrasatructure/telegram/telegram.context";



export async function adminHandler(
ctx:BotContext
){


await ctx.reply(

`
🔐 Admin Panel


Choose an action:

`,

{

reply_markup:{

inline_keyboard:[


[
{
text:"👥 Users",
callback_data:"ADMIN_USERS"
}
],


[
{
text:"📚 Course Content",
callback_data:"ADMIN_COURSE"
}
],


[
{
text:"📢 Broadcast",
callback_data:"ADMIN_BROADCAST"
}
],


[
{
text:"📊 Reports",
callback_data:"ADMIN_REPORTS"
}
],


[
{
text:"⚙️ Settings",
callback_data:"ADMIN_SETTINGS"
}
]


]

}

}

);


}