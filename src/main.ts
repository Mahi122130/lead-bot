import { connectDatabase } 
from "./config/database";


import { bot }
from "./infrasatructure/telegram/telegram.client";


import { logger }
from "./core/logger";



async function bootstrap(){


    await connectDatabase();



    await bot.launch();



    logger.info(
        "Telegram bot started successfully"
    );



    process.once(
        "SIGINT",
        ()=>bot.stop("SIGINT")
    );


    process.once(
        "SIGTERM",
        ()=>bot.stop("SIGTERM")
    );


}



bootstrap();