import { Context, Telegraf } from 'telegraf';
import dotenv from 'dotenv';

dotenv.config();

const token =  process.env.BOT_TOKEN
if (token === undefined) {
    throw new Error('BOT_TOKEN must be provided!')
}

interface SessionData {
    getSessionKey?: any;
    data?: any;
}

interface MyContext extends Context {
    session?: SessionData;
}

export const bot = new Telegraf<MyContext>(token)
