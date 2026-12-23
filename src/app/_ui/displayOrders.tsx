"use client";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { getTripsData } from "../data/tripsData";
import Link from "next/link";

export default function DisplayOrders() {
    
    const { cart, totalQuantity, totalPrice, increaseQuantity, decreaseQuantity, removeFromCart, submitOrder } = useContext(CartContext);
    const trips = getTripsData();

    return (
    <div className="min-h-screen bg-[#FAF2B8]">
        
        { cart.length > 0 ? (
                <main className="max-w-7xl mx-auto px-6 pt-24 pb-16">

        <div className="mb-10">

            <h1 className="text-4xl font-bold text-[#216E55] mt-3">
                My Orders
            </h1>

            <p className="text-[#648C76] mt-3">
                Manage your booked trips and prepare for your next adventure.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

            <section className="lg:col-span-2">

                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-[#216E55]">
                        Your booked trips
                    </h2>

                    <span className="bg-white text-[#216E55] px-4 py-2 rounded-full text-sm font-semibold">
                        {cart.length} trips
                    </span>
                </div>

                { cart.map((cartItem) => {
                    const order = trips.find((trip) => { return trip.id === cartItem.itemId});

                    

                    return (
                        <div key={order!.id} className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                    <div className="bg-white rounded-2xl shadow-md overflow-hidden">

                        <div className="relative h-48 bg-gradient-to-br from-[#216E55] to-[#91BDA5] flex items-center justify-center">
                            <img
                                src={`images/photo${order!.id}.jpg`}
                                alt={order!.destination}
                                className="w-full h-full object-cover"
                            />
                            
                            <span className="absolute top-4 left-4 bg-white text-[#216E55] text-xs font-bold px-3 py-2 rounded-full">
                                WINTER TRIP
                            </span>
                        </div>

                        <div className="p-6">

                            <h3 className="text-xl font-bold text-[#216E55] mb-5">
                                {order?.name}
                            </h3>

                            <div className="space-y-3">

                                <div className="flex items-center gap-3 text-sm">
                                    <span className="text-lg">📍</span>
                                    <span className="text-[#648C76]">
                                        Destination:
                                    </span>
                                    <span className="font-semibold text-[#216E55] ml-auto">
                                        {order?.destination}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3 text-sm">
                                    <span className="text-lg">📅</span>
                                    <span className="text-[#648C76]">
                                        Date:
                                    </span>
                                    <span className="font-semibold text-[#216E55] ml-auto">
                                        {order?.date}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3 text-sm">
                                    <span className="text-lg">💰</span>
                                    <span className="text-[#648C76]">
                                        Price per person:
                                    </span>
                                    <span className="font-semibold text-[#216E55] ml-auto">
                                        {order?.price}$
                                    </span>
                                </div>

                            </div>

                            <div className="border-t border-[#EEE9BD] mt-6 pt-5">

                                <div className="flex items-center justify-between">

                                    <span className="text-sm font-semibold text-[#216E55]">
                                        Number of persons
                                    </span>

                                    <div className="flex items-center gap-4">

                                        <button
                                            type="button"
                                            className="w-9 h-9 rounded-full bg-[#FAF2B8] text-[#216E55] font-bold text-xl hover:bg-[#EEE9BD] transition cursor-pointer"
                                            onClick={() => decreaseQuantity(order!.id)}
                                        >
                                            -
                                        </button>

                                        <span className="font-bold text-[#216E55]">
                                            {cartItem.quantity}
                                        </span>

                                        <button
                                            type="button"
                                            className="w-9 h-9 rounded-full bg-[#216E55] text-white font-bold text-xl hover:bg-[#185840] transition cursor-pointer"
                                            onClick={() => increaseQuantity(order!.id)}
                                        >
                                            +
                                        </button>

                                    </div>
                                </div>

                            </div>

                            <div className="flex items-center justify-between mt-6">

                                <div>
                                    <p className="text-xs text-[#8BA393]">
                                        Trip subtotal
                                    </p>
                                    <p className="text-2xl font-bold text-[#216E55]">
                                        {Number(order?.price) * cartItem.quantity}$
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="text-sm font-semibold text-[#DF2935] hover:text-[#B91C2B] transition cursor-pointer"
                                    onClick={() => removeFromCart(order!.id)}
                                >
                                    Remove trip
                                </button>

                            </div>

                        </div>
                    </div>


                </div>
                    )
                })}
            </section>

            <aside className="bg-white rounded-2xl shadow-md p-7 lg:sticky lg:top-24">

                <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl">❄️</span>
                    <h2 className="text-2xl font-bold text-[#216E55]">
                        Order Summary
                    </h2>
                </div>

                <p className="text-sm text-[#8BA393] mb-6">
                    Review your winter adventure before placing your order.
                </p>

                <div className="border-t border-[#EEE9BD] pt-5 space-y-5">

                    <div className="flex justify-between text-sm">
                        <span className="text-[#648C76]">
                            Booked trips
                        </span>
                        <span className="font-semibold text-[#216E55]">
                            {cart.length} 
                        </span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span className="text-[#648C76]">
                            Total persons
                        </span>
                        <span className="font-semibold text-[#216E55]">
                        {totalQuantity}
                        </span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span className="text-[#648C76]">
                            Subtotal
                        </span>
                        <span className="font-semibold text-[#216E55]">
                            { totalPrice === 0 ? "0" : `${totalPrice}$` }
                        </span>
                    </div>

                </div>

                <div className="border-t border-[#EEE9BD] my-6" />

                <div className="flex items-center justify-between mb-8">
                    <span className="text-lg font-bold text-[#216E55]">
                        Total
                    </span>

                    <span className="text-3xl font-bold text-[#DF2935]">
                        { totalPrice === 0 ? "0" : `${totalPrice}$` }
                    </span>
                </div>

               <Link
                href="/"
                onClick={() => submitOrder()}
                className="inline-flex w-full items-center justify-center bg-[#DF2935] hover:bg-[#C82330] text-white font-bold py-4 px-6 rounded-full shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer text-center whitespace-nowrap"
                >
                Submit Order →
                </Link>

                <p className="text-center text-xs text-[#8BA393] mt-5">
                    ❄ Thank you for choosing WinterTrip!
                </p>

            </aside>

            </div>
        </main>
        ) : 
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
            <p className="text-lg md:text-xl font-medium text-gray-600">
                There are currently no trips to order.
            </p>

            <Link
                href="/trips"
                className="mt-3 font-semibold text-[#da2c38] hover:text-[#226f54] transition-colors duration-200 underline underline-offset-4"
            >
                Browse trips now
            </Link>
        </div> 
        }
    </div>
    );
}