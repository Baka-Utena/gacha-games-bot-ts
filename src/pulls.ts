import express, { Router } from "express";
import db from "./database";


interface IPull {
	id?: number;
	userID?: number;
	itemPulled?: string;
	pullDate?: string;
}

export class Pulls {
	constructor() {
		this.init();
	}
	public router: Router = express.Router();

	private init() {
		this.router.get('/:id', (req, res) => {
			const id = req.params.id;
			const pulls: IPull[] = db.prepare<any[], IPull>('SELECT ItemPulled FROM pulls WHERE UserId = ?').all(id);
			res.send(JSON.stringify(pulls.map((item: any): string => item.ItemPulled)));
		})
	}
}
