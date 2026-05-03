import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { TCartStoreState } from "./types/TCartStore";
import { IItem } from "./interfaces/ICartStore";

import { STORAGE_KEYS } from "../../constants/constants";

export const useCartStore = create<TCartStoreState>() (
    persist(
        (set) => ({
            itens: [],
            open: false,
            openCart: () => {
                set((state) => ({ open: true }))
            },
            closeCart: () => {
                set((state) => ({ open: false }))
            },
            clearCart: () => {
                set({ itens: [] })
            },
            addToCart: (newItem: IItem) => {
                set((state) => {
                    
                    const existIten = state.itens.find(item => item.id === newItem.id);
        
                    if(existIten) {
                        return {
                            itens: state.itens.map(item =>
                                item.id === newItem.id ? {...item, qtd: item.qtd + 1} : item
                            )
                        }
                    } else {
                        return {
                            itens: [ ...state.itens, { ...newItem, qtd: 1 } ]
                        };
                    }
                })
            },
            removeFromCart: (id: number) => {
                set((state) => ({ itens: state.itens.filter(item => item.id !== id) }))
            },
            incrementItemToCart: (id: number) => {
                set((state) => ({
                    itens: state.itens.map(item => 
                        item.id === id ? { ...item, qtd: item.qtd + 1 } : item
                    )
                }))
            },
            decrementItemFromCart: (id: number) => {
                set((state) => ({
                    itens: state.itens.map(item => 
                        item.id === id ? { ...item, qtd: item.qtd - 1 } : item
                    )
                    .filter(item => item.qtd > 0)
                }))
            },
        }),
        {
            name: STORAGE_KEYS.CART,
            storage: createJSONStorage(() => localStorage)
        }
    )
)