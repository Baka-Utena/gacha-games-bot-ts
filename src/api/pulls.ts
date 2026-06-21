import express, { Router } from "express";
import db from "../database.js";

interface IPull {
	id?: number;
	userID?: number;
	itemPulled?: string;
	pullDate?: string;
}

interface ICharacter {
	item?: string;
	counter: number;
}

export class Pulls {
	constructor() {
		this.init();
	}
	public router: Router = express.Router();

	private init() {

		this.router.get('/:id', (req, res) => {
			const id = req.params.id;
			const characters: ICharacter[] = db.prepare<any[], IPull>('SELECT itemPulled FROM pulls WHERE UserId = ?').all(id)
				.map((i: any): ICharacter => ({
					item: i.ItemPulled,
					counter: 0
				}));

			for (let a = 0; a < characters.length; a++) {
				characters[a].counter = 0;
				for (let i = 0; i < characters.length; i++) {
					if ((characters[a].item === characters[i].item) && (a !== i)) {
						characters.splice(i, 1);
						i--;
						if (characters[a].counter < 6) {
							characters[a].counter++;
						}
					}
				}
			}
			res.send(JSON.stringify(characters));
		})
	}
}
