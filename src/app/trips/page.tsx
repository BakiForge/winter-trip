import DisplayTrips from "../_ui/displayTrips";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Winter Trip | Trips",
    description: "Page where you can view all of the available trips"
}

export default async function TripsPage() {

    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    console.log(users);

    return (
       <DisplayTrips />
    );

}