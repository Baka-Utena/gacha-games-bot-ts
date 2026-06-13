import { bot } from "./bot.js";

export abstract class Handler {
    isCalledInGroup(chatType: string): boolean {
        return (chatType === 'group');
    }

    start(isGroupUse: boolean, command: string, callback: Function): void {
        // let regex = new RegExp(`^\/${command}`);
        bot.command(command, async (ctx) => {
            let chatType = ctx.message?.chat.type;
            if (isGroupUse || !this.isCalledInGroup(chatType)) {
                callback(ctx);
            } else {
                ctx.reply('Команда работает только в приватном режиме')
            }
        });
    }
}
