"use client";

import type { CartItem } from "../context/CartContext";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Link from "next/link";

export default function AddToCartButton({itemId, name, price, quantity} : CartItem) {

    const { addToCart } = useContext(CartContext);

    return (
        <Link href={"/"}> {/** TODO: Link button to the /orders page */}
            <button 
            onClick={() => addToCart(itemId, name, price, quantity)}
            className="w-full bg-[#DF2935] hover:bg-[#C82330] text-white font-bold py-4 px-6 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-3 cursor-pointer"
            >
                <span>Add to cart</span>
                <span className="text-lg">→</span>
            </button>
        </Link>
    );

}