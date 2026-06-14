import * as fs from 'fs';
import { Context, Input } from "telegraf";
import { bot } from "../bot.js";
import { Handler } from "../handler.js";
import { MyContext } from "../myContext.interface";
import db from "./../database";

const gachaImages: string = JSON.parse(
	fs.readFileSync(
		new URL('../../data/gacha.json', import.meta.url)
	).toString()
);
const questions: string = JSON.parse(
	fs.readFileSync(
		new URL('../../data/questions.json', import.meta.url)
	).toString()
);

function getRandomNumber(count: number): number {
	let rand: number = 1 + Math.random() * (count);
	return Math.floor(rand);
}

//const imagesSource = 'https://gachabot.utena.su/images/';
const localImagesSource: string = './data/images/';
let user: number = 0;

export class Gacha extends Handler {
	constructor() {
		super();
		this.init();
	}

	private init(): void {
		this.start(true, 'gacha',
			(ctx: Context) => {
				this.pull(ctx);
			}
		)
	}

	async pull(ctx: MyContext): Promise<void> {
		let questionNumber: number = getRandomNumber(questions.length) - 1;
		//let gachaWasPulled: boolean = false;

		await ctx.reply(questions[questionNumber], {
			//reply_to_message_id: ctx?.message?.message_id,
			reply_parameters: {
				message_id: ctx?.message?.message_id ?? 0
			},
			reply_markup: {
				force_reply: true,
				selective: true
			}
		}).then(
			(reply): void => {
				user = ctx.message?.from.id ?? 0;
				//console.log(ctx.message);
				bot.on('text', async (ctx2): Promise<void> => {
					//console.log(user);
					//console.log(ctx2.message);
					let isReply: boolean = ctx2.message.hasOwnProperty('reply_to_message');
					//console.log(`${user} ${ctx2.message.from.id}`);
					let isSameUser: boolean = user === ctx2.message.from.id;
					if (isReply) {
						if (isSameUser) {
							await ctx2.reply('ВЖУХ',
								{
									reply_parameters: {
										message_id: ctx2.message.message_id ?? 0
									}
									//reply_to_message: ctx2.message.reply_to_message?.message_id,
								}).then(
								async (): Promise<void> => {
									let photoNumber: number = getRandomNumber(gachaImages.length) - 1;
									//let photo: InputFile = fromLocalFile
									await ctx2.replyWithPhoto(Input.fromLocalFile(`${localImagesSource}${gachaImages[photoNumber]}`), {
										reply_parameters: {
											message_id: ctx2.message.message_id ?? 0
										}
									});
									db.pragma('journal_mode = WAL');
									const insert = db.prepare(
										'INSERT into pulls (UserId, ItemPulled, PullDate) VALUES (?,?,?)',
									);
									insert.run(ctx2.message?.from.id, gachaImages[photoNumber], Date().toString());
								}
							)
						} else {
							await ctx2.reply('Вы тянете чужую гачу!',
								{
									reply_parameters: {
										message_id: ctx2.message.message_id ?? 0
									}
								})
						}
					}
				}).catch((err) => {
					console.log('Ошибка при дёрганьи гачи: ', err);
					ctx.reply("Произошла ошибка, попробуйте повторить действие");
				});
			}
		)

		/*                bot.telegram.sendMessage(ctx.userid,
							questions[questionNumber],
							{
								reply_to_message_id: messageid,
								reply_markup: JSON.stringify({force_reply: true, selective: true})
							}
						).then(
							async sentMessage => {
								const replyListenerId = bot.onReplyToMessage(
									sentMessage.chat.id,
									sentMessage.message_id,
									async reply => {
										bot.sendMessage(userid, "ВЖЖЖЖЖУХ!..").then(
											setTimeout(() => {
													console.log(imagesSource + gachaImages[photoNumber]);
													bot.sendPhoto(userid, imagesSource + gachaImages[photoNumber]).then(
														bot.removeReplyListener(replyListenerId)
													).catch(err => {
														console.log(err);
														bot.sendMessage(userid, "Что-то пошло не так...")
													}), 150
												}
											)
										)
									}
								)
							}
						);*/
	}
}
