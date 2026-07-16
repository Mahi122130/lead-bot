import {
    Telegraf,
    Scenes,
    session
} from "telegraf";


import { env }
from "../../config/env";


import { logger }
from "../../core/logger";


import { BotContext }
from "./telegram.context";



// =====================================
// USER MODULE
// =====================================


import { registrationScene }
from "../../modules/users/scenes/registration.scene";


import { startHandler }
from "../../modules/users/handlers/start.handler";




// =====================================
// COURSE MODULE
// =====================================


import { dashboardHandler }
from "../../modules/courses/handlers/dashboard.handler";


import { courseHandler }
from "../../modules/courses/handlers/course.handler";






// =====================================
// ADMIN MODULE
// =====================================


import { adminHandler }
from "../../modules/admins/handlers/admin.handler";


import { adminMiddleware }
from "../../modules/admins/middleware/admin.middleware";


import { adminCourseHandler }
from "../../modules/admins/handlers/course.handler";


import { documentUploadHandler }
from "../../modules/admins/handlers/document.upload.handler";


import { usersHandler }
from "../../modules/admins/handlers/users.handler";


import { AdminUploadService }
from "../../modules/admins/services/AdminUpload.service";





const adminUploadService =
new AdminUploadService();






// =====================================
// CREATE BOT
// =====================================


export const bot =
new Telegraf<BotContext>(
    env.BOT_TOKEN
);






// =====================================
// SCENE CONFIGURATION
// =====================================


const stage =
new Scenes.Stage<BotContext>(

[
    registrationScene
]

);






// =====================================
// GLOBAL MIDDLEWARE
// =====================================


bot.use(
    session()
);


bot.use(
    stage.middleware()
);







// =====================================
// USER COMMANDS
// =====================================


bot.start(
    startHandler
);





bot.command(
"dashboard",
dashboardHandler
);






bot.command(
"help",
async(ctx)=>{


await ctx.reply(
`
🏠 Real Estate Sales Training Bot


Commands:


/start
Create account


/dashboard
Open information


/admin
Admin panel


/help
Help

`
);


});









// =====================================
// ADMIN COMMAND
// =====================================


bot.command(

"admin",

adminMiddleware,

adminHandler

);









// =====================================
// CALLBACK HANDLERS
// =====================================


bot.on(

"callback_query",

async(ctx,next)=>{


const data =

"data" in ctx.callbackQuery

?

ctx.callbackQuery.data

:

"";





// =================================
// ADMIN USERS
// =================================


if(
data === "ADMIN_USERS"
){


await ctx.answerCbQuery();


return usersHandler(ctx);


}






// =================================
// ADMIN COURSE
// =================================


if(
data === "ADMIN_COURSE"
){


await ctx.answerCbQuery();


return adminCourseHandler(ctx);


}







// =================================
// ADMIN SELECT DAY
// =================================


if(
data.startsWith("UPLOAD_DAY_")
){


const day =

Number(

data.replace(
"UPLOAD_DAY_",
""
)

);



const telegramId =
ctx.from.id;



adminUploadService.setDay(

telegramId,

day

);




await ctx.answerCbQuery();




await ctx.reply(

`
📚 Day ${day} selected.


Now upload the document.


Allowed formats:

✅ PDF
✅ DOCX
✅ PPTX
✅ XLSX

`

);



return;

}







// =================================
// CUSTOMER CONTENT
// =================================


if(
data.startsWith("DAY_")
){


return courseHandler(
ctx,
next
);


}







await ctx.answerCbQuery();


return next();


}

);











// =====================================
// DOCUMENT UPLOAD
// =====================================


bot.on(

"document",

documentUploadHandler

);









// =====================================
// TEXT FALLBACK
// =====================================


bot.on(

"text",

async(ctx)=>{


const text =
ctx.message.text;




if(
text.startsWith("/")
){

return;

}





await ctx.reply(

`
❌ I don't understand this message.


Use:


/dashboard

to continue.

`

);


}

);









// =====================================
// ERROR HANDLER
// =====================================


bot.catch(

(error,ctx)=>{


logger.error(

{

error,

updateId:
ctx.update.update_id

},

"Telegram bot error"

);


}

);