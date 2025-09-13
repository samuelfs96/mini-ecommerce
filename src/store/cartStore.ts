import {create} from 'zustand';

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

type CartState = {
    items: CartItem[];
    addItem: (item: Omit<CartItem, "quantity">) => void;
    removeItem: (id: number) => void;
}

export const useCartStore = create<CartState>((set) => ({
    items: [],
    addItem: (item) => set((state) => {
        const exist = state.items.find(it => it.id === item.id)
        if(exist){
            return {items: state.items.map(it => it.id === item.id ? {...it, quantity: it.quantity + 1} : it)}
        }
        return {items: [...state.items, {...item, quantity: 1}]}
    }),
    removeItem: (id) => set((state) => {
        const zero = state.items.find(it => it.id === id)
        if(zero?.quantity !== 1){
            return {items: state.items.map(it => it.id === id ? {...it, quantity: it.quantity - 1} : it)}
        }
        return {items: state.items.filter(it => it.id !== id)}
    })
}))