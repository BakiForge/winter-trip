import { Snowflake, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {

    return (
        <main className="min-h-screen bg-[#f4f0bb] flex items-center justify-center px-6 py-12">

            <div className="flex flex-col items-center text-center max-w-lg">

                <Snowflake className="text-[#226f54] w-8 h-8 mb-6" />

                {/* Gingerbread character */}
                <div className="relative mb-6">
                    <span className="text-8xl md:text-9xl">🍪</span>
                    <span className="absolute -top-5 right-0 text-4xl">
                        🎅
                    </span>
                </div>

                <h1 className="text-4xl md:text-5xl font-extrabold text-[#da2c38] mb-4">
                    Trip not found!
                </h1>

                <p className="text-lg text-gray-700 font-medium mb-8">
                    Oops! We couldn't find the trip you were looking for.
                </p>

                <Link
                    href="/trips"
                    className="flex items-center gap-2 bg-[#226f54] hover:bg-[#18563e] text-white px-7 py-3 rounded-full font-semibold transition-all duration-200 hover:scale-105 shadow-md"
                >
                    <ArrowLeft size={19} />
                    Browse trips
                </Link>

            </div>
        </main>
    );

}