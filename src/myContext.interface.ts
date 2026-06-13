import { Context } from "telegraf";

export interface SessionData {
	data: any;
}
export interface MyContext extends Context {
	session?: SessionData;
}
