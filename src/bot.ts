import * as mineflayer from "mineflayer";
import { setupChat } from "./chat/chat";
import { ChatEvent } from "./chat/chatEvent";
import TypedEmitter from "typed-emitter";
import { EventEmitter } from "node:events";
import Command from "./command/command";
import { setupCommandHandler } from "./command/commandHandler";

export default class Anabot extends (EventEmitter as new () => TypedEmitter<ChatEvent>) {
    bot: mineflayer.Bot;
    commands: Command[];
    commandsPath: string;
    playerWhitelist: string[];

    constructor(
        bot: mineflayer.Bot,
        password: string,
        commandsPath: string,
        playerWhitelist: string[],
    ) {
        super();
        this.bot = bot;
        this.commands = [];
        this.commandsPath = commandsPath;
        this.playerWhitelist = playerWhitelist;

        setupChat(this);
        setupCommandHandler(this);

        this.bot.once("spawn", () => bot.chat("/login " + password));
    }
}
