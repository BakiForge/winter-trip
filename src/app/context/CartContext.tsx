
"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/router";

export type CartItem = {
    itemId: number;
    name: string;
    price: string;
    quantity: number;
};

type CartContextType = {
    cart: CartItem[];
    addToCart: (productId: number, productName: string, productPrice: string, productQuantity: number) => void;
    totalQuantity: number;
    totalPrice: number;
    increaseQuantity: (orderId: number) => void;
    decreaseQuantity: (orderId: number) => void;
    removeFromCart: (orderId: number) => void;
    submitOrder: () => void
};

export const CartContext = createContext<CartContextType>({
    cart: [],
    addToCart: () => {},
    totalQuantity: 0,
    totalPrice: 0,
    increaseQuantity: () => {},
    decreaseQuantity: () => {},
    removeFromCart: () => {},
    submitOrder: () => {}
});

export default function CartData({ children }: {
    children: ReactNode;
}) {

    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const savedCart = localStorage.getItem("cart");

        if (savedCart) {
            try {
                setCart(JSON.parse(savedCart));
            } catch {
                setCart([]);
            }
        }

        setIsLoaded(true);
    }, []);


    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("cart", JSON.stringify(cart));
        }
    }, [cart, isLoaded]);

    const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

    const totalPrice = cart.reduce((total, item) => total + item.quantity * Number(item.price), 0 );


    function addToCart(
        productId: number,
        productName: string,
        productPrice: string,
        productQuantity: number
    ) {
        setCart((currentCart) => {
            const existingProduct = currentCart.find((item) => item.itemId === productId);

            if (existingProduct) {
                return currentCart.map((item) =>
                    item.itemId === productId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...currentCart,
                {
                    itemId: productId,
                    name: productName,
                    price: productPrice,
                    quantity: 1
                }
            ];
        });
    }

 
    function increaseQuantity(orderId: number) {
        setCart((currentCart) =>
            currentCart.map((item) =>
                item.itemId === orderId
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

  
    function decreaseQuantity(orderId: number) {
        setCart((currentCart) =>
            currentCart
                .map((item) =>
                    item.itemId === orderId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    }

  
    function removeFromCart(orderId: number) {
        setCart((currentCart) =>
            currentCart.filter((item) => item.itemId !== orderId)
        );
    }

    function submitOrder() {

        localStorage.clear();
        setCart([]);
        alert("You have successfully submitted your order.");

    }

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                totalQuantity,
                totalPrice,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                submitOrder
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
