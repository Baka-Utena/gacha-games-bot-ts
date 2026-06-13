import {Handler} from "../handler.js";
import {Context} from "telegraf";

export class Admins extends Handler {
	constructor() {
		super();
		this.init();
	}

	init() {
		this.start(true, 'admins',
			async (ctx: Context) => {
				ctx.getChatAdministrators()
					.then(
						(data) => {
							let adminsFormatted = data.filter(admin => !admin.user.is_bot)
								.map(admin => {
									return `<a href='tg://user?id=${admin.user.id}'>${admin.user.username ? '@' + admin.user.username : admin.user.first_name}</a>`;
								}).join(', ');
							ctx.reply(adminsFormatted,
								{
									parse_mode: 'HTML'
								}
							);
						}
					)
					.catch(() => {
							console.log('error');
							ctx.reply('Админов не обнаружено')
						}
					);
			}
		)
	}
}
