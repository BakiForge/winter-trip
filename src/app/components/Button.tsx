"use client";

import type { CartItem } from "../context/CartContext";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function AddToCartButton({itemId, name, price, quantity} : CartItem) {

    const { addToCart } = useContext(CartContext);

    return (
        <button onClick={() => addToCart(itemId, name, price, quantity)}>Add to cart</button>
    );

}