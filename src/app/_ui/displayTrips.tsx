"use client";

import { getTripsData } from "../data/tripsData";
import Link from "next/link";

export default function DisplayTrips() {

    const trips = getTripsData();

    return (
        <div>
        <main className="min-h-screen bg-[#f4f0bb] px-6 md:px-16 pt-32 pb-12">

        <div className="max-w-7xl mx-auto mb-12">
            <span className="text-[#da2c38] uppercase tracking-[0.25em] text-sm font-bold">
            Explore the magic
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-[#226f54] mt-4">
            Our Winter Trips
            </h1>

            <p className="text-[#226f54]/70 mt-4 text-lg">
            Discover beautiful destinations and create unforgettable memories.
            </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 gap-8">

            {trips.map((trip) => (
             <div key={trip.id} className="bg-white rounded-3xl overflow-hidden shadow-lg flex flex-col md:flex-row hover:shadow-xl transition">

                <div className="md:w-[35%] h-64 md:h-auto">
                    <img
                    src="/images/zermatt.jpg"
                    alt="Zermatt winter destination"
                    className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex-1 p-7 md:p-10 flex flex-col justify-center">

                    <span className="text-[#da2c38] text-sm font-bold uppercase tracking-wider mb-3">
                    Featured destination
                    </span>

                    <h2 className="text-3xl font-bold text-[#226f54] mb-5">
                    {trip.name}
                    </h2>

                    <div className="space-y-3 text-[#226f54]/80">

                    <div className="flex items-center gap-3">
                        <span className="font-semibold">Location:</span>
                        <span>{trip.destination}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="font-semibold">Date:</span>
                        <span>{trip.date}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="font-semibold">Price:</span>
                        <span className="text-[#da2c38] font-bold text-xl">
                        {trip.price}$
                        </span>
                        <span className="text-sm">/ person</span>
                    </div>

                    </div>
                </div>

                <div className="md:w-52 p-7 md:p-8 flex items-center justify-center border-t md:border-t-0 md:border-l border-[#226f54]/10">

                    <Link
                    href={`/trips/${trip.id}`}
                    className="w-full flex items-center justify-center bg-[#da2c38] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#b91f2b] transition-all"
                    onClick={() => console.log(trip.id)}
                    >
                    Book
                    </Link>

                </div>

            </div>
            ))}

        </div>

     </main>
    </div>
    );
}