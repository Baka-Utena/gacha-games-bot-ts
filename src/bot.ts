import { Context, Telegraf } from 'telegraf';
import { HttpsProxyAgent } from 'https-proxy-agent';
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

export const bot = new Telegraf<MyContext>(token, {
	telegram: {
		agent: new HttpsProxyAgent('http://localhost:10808')
	}
})
