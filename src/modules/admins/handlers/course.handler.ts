import { BotContext }
from "../../../infrasatructure/telegram/telegram.context";



export async function adminCourseHandler(
ctx:BotContext
){


await ctx.answerCbQuery();



await ctx.reply(

`
📚 Course Content


Choose day to upload:

`,

{

reply_markup:{

inline_keyboard:[


[
{
text:"Day 1",
callback_data:"UPLOAD_DAY_1"
}
],


[
{
text:"Day 2",
callback_data:"UPLOAD_DAY_2"
}
],


[
{
text:"Day 3",
callback_data:"UPLOAD_DAY_3"
}
],


[
{
text:"Day 4",
callback_data:"UPLOAD_DAY_4"
}
],


[
{
text:"Day 5",
callback_data:"UPLOAD_DAY_5"
}
],


[
{
text:"Day 6",
callback_data:"UPLOAD_DAY_6"
}
],


[
{
text:"Day 7",
callback_data:"UPLOAD_DAY_7"
}
]


]

}

}

);


}