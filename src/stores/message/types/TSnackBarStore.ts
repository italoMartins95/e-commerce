import { IMessage } from "../interfaces/IMessageStore";

export type TState = {
    messages: Array<IMessage>;
};

export type TAction = {
    showMessage: (newMessage: IMessage) => void;
    hiddenMessage: (messageId: string) => void;
};

export type TMessageState = TState & TAction;