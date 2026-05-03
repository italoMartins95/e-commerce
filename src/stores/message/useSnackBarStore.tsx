import { create } from "zustand";

import { TMessageState } from "./types/TSnackBarStore";
import { IMessage } from "./interfaces/IMessageStore";

export const useMessageState = create<TMessageState>()((set) => ({
  messages: [],
  showMessage: (newMessage: IMessage) => {

    set((state) => ({ messages: [newMessage, ...state.messages] }));
    
    setTimeout(() => {
      set((state) => ({
        messages: state.messages.filter(
          (message) => message.id !== newMessage.id
        ),
      }));
    }, 2500);
  },
  hiddenMessage: (id: string) => {
    set((state) => ({
      messages: state.messages.filter((message) => message.id !== id),
    }));
  },
}));
