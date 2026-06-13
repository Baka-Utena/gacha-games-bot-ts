import { Context } from "telegraf";
import { Handler } from "../handler";

interface IPull {
	id?: number;
	userID?: number;
	itemPulled?: string;
	pullDate?: string;
}

export class Roster extends Handler {
	constructor() {
		super();
		this.init();

	}

	private init(): void {
		this.start(true, 'roster2', async (ctx: Context) => {
			await ctx.reply(`Нажмите на кнопку https://t.me/GachaAndGamesBot/roster?startapp=${ctx.message?.from.id}`, {
				reply_parameters: {
					message_id: ctx.message?.message_id ?? 0
				}
			})
		})
	}
}
