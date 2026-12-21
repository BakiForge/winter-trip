"use client";

import { createContext, useEffect, useState } from "react";

export type CartItem = {
    itemId: number,
    name: string,
    price: string,
    quantity: number
}

type CartContext = {
    cart: {}[],
    addToCart: (productId: number, productName: string, productPrice: string, productQuantity: number) => void,
    totalQuantity: number,
    totalPrice: number,
    increaseQuantity: (orderId: number) => void,
    decreaseQuantity: (orderId: number) => void
}

export const CartContext = createContext<CartContext>({
    cart: [{}],
    addToCart: () => {},
    totalQuantity: 0,
    totalPrice: 0,
    increaseQuantity: () => {},
    decreaseQuantity: () => {}
}); 

export default function CartData({ children } : {
    children : React.ReactNode
}) {

    const [cart, setCart] = useState<CartItem[]>([]);

    useEffect(() => {
        const savedCart = localStorage.getItem("cart");
        
        if(savedCart) {
            setCart(JSON.parse(savedCart || "[]"));
        }
    }, []);

    let totalQuantity = calculateTotalQuantity();
    let totalPrice = calculateTotalPrice();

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
            const newCart = setCart([...cart, {
            itemId: productId,
            name: productName,
            price: productPrice,
            quantity: 1
        }]);
        localStorage.setItem("cart", JSON.stringify(newCart));
        }

    }

    function calculateTotalQuantity() {
        let totalQuantity = 0;

        cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
        });
        
        return totalQuantity;
    }

    function calculateTotalPrice() {
        let totalPrice = 0;

        cart.forEach((cartItem) => {
            totalPrice += cartItem.quantity * Number(cartItem.price);
        });

        return totalPrice;
    }

    function increaseQuantity(orderId: number) {
        
        const existingProduct = cart.find((cartItem) => {
            return cartItem.itemId === orderId;
        });

        if(existingProduct) {
            
            const newCart = cart.map((cartItem) => {
                if(cartItem.itemId === orderId) {
                    return { ...cartItem, quantity: cartItem.quantity + 1};
                } else {
                    return cartItem;
                }
            });

            setCart(newCart);
            localStorage.setItem("cart", JSON.stringify(newCart));
        }
        
    }

    function decreaseQuantity(orderId: number) {

        const existingProduct = cart.find((cartItem) => {
            return cartItem.itemId === orderId;
        });

        if(existingProduct) {

            const newCart = cart.map((cartItem) => {
                if(cartItem.itemId === orderId) {
                    return { ...cartItem, quantity: cartItem.quantity - 1}
                } else {
                    return cartItem;
                }
            });

            setCart(newCart);
            localStorage.setItem("cart", JSON.stringify(newCart));
        }
    }

    return (
      <CartContext.Provider value={{cart, addToCart, totalQuantity, totalPrice, increaseQuantity, decreaseQuantity}}>
        {children}
      </CartContext.Provider>
    );
}
