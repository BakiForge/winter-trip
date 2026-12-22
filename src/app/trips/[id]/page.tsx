import { findSpecificTrip } from "@/app/data/tripsData";
import AddToCartButton from "@/app/components/Button";
import { Suspense } from "react";
import { notFound } from "next/navigation";

export async function generateMetadata({params} : {
   params: Promise<{id: string}>
}) {
    
    const id = (await params).id;
    const trip = findSpecificTrip(id);

    return {
        title: `${trip!.title}`,
        description: `${trip!.additionalInfo}`
    }
}

export default async function TripPage({ params } : {
    params : Promise<{id: string}>
}) {

    const id = (await params).id;

    const foundTrip = findSpecificTrip(id);

    if(parseInt(id) > 6 || parseInt(id) !== Number(id)) {

        notFound();

    }

    if(foundTrip) {

        return (
        <div className="min-h-screen bg-[#FAF2B8]">

            <Suspense>
                 <main className="max-w-6xl mx-auto px-6 pt-24 py-12">

                <div className="mb-10">
                    <span className="text-[#DF2935] uppercase tracking-[3px] text-sm font-bold">
                        Discover the magic
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold text-[#216E55] mt-3">
                        {foundTrip.name}
                    </h1>

                    <p className="text-[#648C76] mt-4 text-lg">
                        Everything you need to know about your next winter adventure.
                    </p>
                </div>

                <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

                    <div className="relative bg-gradient-to-r from-[#174F42] to-[#287B60] px-8 py-12 md:px-12">

                        <div className="absolute right-10 top-4 text-8xl text-white/10">
                            ❄
                        </div>

                        <div className="relative z-10 max-w-xl">
                            <span className="inline-block bg-white/15 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">
                                ✨ Featured winter destination
                            </span>

                            <h2 className="text-3xl md:text-4xl font-bold text-white">
                                Your winter story starts here.
                            </h2>

                            <p className="text-white/80 mt-4 leading-relaxed">
                                Create unforgettable memories, explore beautiful
                                destinations and enjoy the magic of winter.
                            </p>
                        </div>
                    </div>

                    <div className="p-8 md:p-12">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                            <div>
                                <span className="text-[#DF2935] text-sm font-bold uppercase tracking-widest">
                                    About the trip
                                </span>

                                <h3 className="text-2xl font-bold text-[#216E55] mt-3 mb-5">
                                    Experience something special.
                                </h3>

                                <p className="text-[#648C76] leading-8">
                                    {foundTrip.additionalInfo}
                                </p>

                                <div className="mt-10 space-y-5">

                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-[#FAF2B8] flex items-center justify-center text-2xl">
                                            📅
                                        </div>

                                        <div>
                                            <p className="text-sm text-[#8BA393]">
                                                Trip date
                                            </p>
                                            <p className="font-bold text-[#216E55]">
                                                {foundTrip.date}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-[#FAF2B8] flex items-center justify-center text-2xl">
                                            ❄️
                                        </div>

                                        <div>
                                            <p className="text-sm text-[#8BA393]">
                                                Destination
                                            </p>
                                            <p className="font-bold text-[#216E55]">
                                                {foundTrip.name}
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="bg-[#FAF7DC] rounded-2xl p-7 md:p-8 border border-[#EEE9BD]">

                                <span className="text-[#DF2935] text-sm font-bold uppercase tracking-widest">
                                    Your adventure awaits
                                </span>

                                <h3 className="text-2xl font-bold text-[#216E55] mt-3">
                                    Book your winter trip
                                </h3>

                                <p className="text-[#789582] text-sm mt-2">
                                    Get ready for an unforgettable experience.
                                </p>

                                <div className="border-t border-[#E5DFB5] my-7" />

                                <p className="text-sm text-[#789582]">
                                    Price per person
                                </p>

                                <div className="flex items-baseline gap-2 mt-2 mb-8">
                                    <span className="text-4xl font-bold text-[#216E55]">
                                        {foundTrip.price}$
                                    </span>
                                    <span className="text-sm text-[#8BA393]">
                                        / person
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm mb-5">
                                    <span className="text-[#789582]">
                                        Destination
                                    </span>
                                    <span className="font-semibold text-[#216E55]">
                                        {foundTrip.name}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm mb-8">
                                    <span className="text-[#789582]">
                                        Departure date
                                    </span>
                                    <span className="font-semibold text-[#216E55]">
                                        {foundTrip.date}
                                    </span>
                                </div>

                                <AddToCartButton
                                    itemId={foundTrip.id}
                                    name={foundTrip.name}
                                    price={foundTrip.price}
                                    quantity={1}
                                />

                                <p className="text-center text-xs text-[#8BA393] mt-5">
                                    ❄ Make this winter unforgettable.
                                </p>

                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center py-10">
                    <span className="text-3xl">❄️</span>

                    <h2 className="text-2xl font-bold text-[#216E55] mt-4">
                        Make memories that last forever.
                    </h2>

                    <p className="text-[#789582] mt-3">
                        Winter is better when shared with the people you love.
                    </p>
                </div>

            </main>
            </Suspense>
            

           
    </div>
    );

    }

}