import { bot } from "./bot.js";
import express from "express";
import cors from "cors";
import { session } from "telegraf";
import { Admins } from "./handlers/admins.js";
import { Gacha } from "./handlers/gacha.js";
import { Roster } from "./handlers/roster.js";
import { Pulls } from "./api/pulls.js";
import { Username } from "./api/username.js";
//import fs from "fs";

bot.use(session({
	defaultSession: () => ({data: 'any'}),
}));
const app = express();

const gacha = new Gacha();
const admins = new Admins();
const roster = new Roster();
const pulls = new Pulls();
const username = new Username();

app.use(express.json());
app.use(cors({ origin: '*' }));
app.use('/api/pulls', pulls.router);
app.use('/api/username', username.router);
app.listen(3000, () => {
	console.log("Server started on port 3000");
});

bot.catch((err) => {
	console.log('Ooops ', err);
})

bot.launch();
