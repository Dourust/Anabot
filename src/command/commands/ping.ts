import Command from "../command";

const command: Command = {
    prefix: "#ping",
    exec(anabot) {
        anabot.bot.chat("pong");
    },
};

export = command;
