"use client";

import { createContext, useState } from "react";

export type CartItem = {
    itemId: number,
    name: string,
    price: string,
    quantity: number
}

type CartContext = {
    cart: {}[],
    addToCart: (productId: number, productName: string, productPrice: string, productQuantity: number) => void,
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

    const [cart, setCart] = useState<CartItem[]>(JSON.parse(localStorage.getItem("cart") || "[]"));


    let totalQuantity = calculateTotalQuantity();

    function addToCart(productId: number, productName: string, productPrice: string, productQuantity: number) {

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
            localStorage.setItem("cart", JSON.stringify(newCart));

        } else {
            setCart([...cart, {
            itemId: productId,
            name: "Milk",
            price: "100",
            quantity: 1
        }]);
        localStorage.setItem("cart", JSON.stringify(cart));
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
