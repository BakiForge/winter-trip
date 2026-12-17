"use client";

import { createContext, useState } from "react";

type CartItem = {
    itemId: number,
    name: string,
    price: string,
    quantity: number
}

type CartContext = {
    cart: {}[],
    addToCart: (productId: number) => void,
    totalQuantity: number
}

export const CartContext = createContext<CartContext>({
    cart: [{}],
    addToCart: () => {},
    totalQuantity: 0
});

export default function CartData({ children } : {
    children : React.ReactNode
}) {

    const [cart, setCart] = useState<CartItem[]>([]);


    let totalQuantity = calculateTotalQuantity();
    console.log(cart);
    console.log(totalQuantity);

    function addToCart(productId: number) {

        const existingProduct = cart.find((cartItem) => {
            return cartItem.itemId === productId;
        });

        if(existingProduct) {

            const newCart = cart.map((cartItem) => {
                if(cartItem.itemId === productId) {
                    return {...cartItem, quantity: cartItem.quantity + 1}
                } else {
                    return cartItem;
                }
            });

            setCart(newCart);

        } else {
            setCart([...cart, {
            itemId: productId,
            name: "Milk",
            price: "100",
            quantity: 1
        }]);
        }

    }

    function calculateTotalQuantity() {
        let totalQuantity = 0;

        cart.forEach((cartItem) => {
            totalQuantity += cartItem.quantity;
        });

        return totalQuantity;
    }

    return (
      <CartContext.Provider value={{cart, addToCart, totalQuantity}}>
        {children}
      </CartContext.Provider>
    );
}
