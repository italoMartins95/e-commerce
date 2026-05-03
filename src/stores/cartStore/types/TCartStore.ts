import { IItem } from "../interfaces/ICartStore";

export type TState = {
    itens: Array<IItem>;
    open: boolean;
};
  
export type TAction = {
    clearCart: () => void;
    addToCart: (item: IItem) => void;
    removeFromCart: (id: number) => void;
    incrementItemToCart: (id: number) => void;
    decrementItemFromCart: (id: number) => void;
    openCart: () => void;
    closeCart: () => void
};

export type TCartStoreState = TState & TAction;