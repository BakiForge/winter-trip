import { findSpecificTrip } from "@/app/data/tripsData";
import Navbar from "@/app/components/Navbar";
import AddToCartButton from "@/app/components/Button";

export default async function TripPage({ params } : {
    params : Promise<{id: string}>
}) {

    const id = (await params).id;

    const foundTrip = findSpecificTrip(id);

    if(foundTrip) {

        return (
            <div>
                <Navbar />
                <p>Trip number {foundTrip.id}</p>
                <p>Trip name: {foundTrip.name}</p>
                <p>Trip destination: {foundTrip.destination}</p>
                <p>Trip price: {foundTrip.price}$</p>
                <AddToCartButton itemId={foundTrip.id}
                                 name={foundTrip.name}
                                 price={foundTrip.price}
                                 quantity={1}

                />
                {/**
                 * TODO: GENERATE A PROPER LAYOUT FOR THE TRIP PAGE
                 */}
            </div>
        );

    }

}