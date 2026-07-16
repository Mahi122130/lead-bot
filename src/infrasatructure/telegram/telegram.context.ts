
import { Context } from "telegraf";
import { Scenes } from "telegraf";


export interface BotContext
extends Context,
Scenes.WizardContext {}