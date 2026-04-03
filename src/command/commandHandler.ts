import * as fs from "node:fs";
import Anabot from "../bot";
import path from "node:path";
import { isCommand } from "./command";

export function setupCommandHandler(anabot: Anabot) {
    for (const filename of fs
        .readdirSync(anabot.commandsPath)
        .filter((str) => str.endsWith(".ts"))) {
        const command = require(path.join(anabot.commandsPath, filename));
        if (!isCommand(command)) {
            throw new Error(`${filename} does not a Command`);
        }
        anabot.commands.push(command);
    }

    anabot.on("chat", (msg) => {
        if (!anabot.playerWhitelist.includes(msg.name)) return;
        for (const command of anabot.commands) {
            if (msg.text.startsWith(command.prefix)) {
                command.exec(
                    anabot,
                    msg.name,
                    msg.text.substring(command.prefix.length).trim(),
                );
            }
        }
    });
}
