import express, { Router } from "express";
import { bot } from "../bot.js";

export class Username {
	constructor() {
		this.init();
	}
	public router: Router = express.Router();

	init() {
		this.router.get('/:id', (req: express.Request, res: express.Response) => {
			const id = req.params.id;
			bot.telegram.getChat(id)
				.then(chat => {
					if (chat.type === "private") {
						if (chat.first_name || chat.last_name) {
							res.send(`${chat.first_name ?? ''} ${chat.last_name ?? ''}`);
						} else {
							res.send(`${chat.username ?? id}`);
						}
					}
				})
				.catch(err => console.error(err));
		})
	}
}
