import Anabot from "../bot";

export function isCommand(object: any): boolean {
    return (
        typeof object.prefix === "string" && typeof object.exec === "function"
    );
}

export default interface Command {
    prefix: string;
    exec: (anabot: Anabot, username: string, param: string) => void;
}
