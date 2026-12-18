
const trips = [
  {
    id: 1,
    name: "Christmas in Zermatt",
    destination: "Zermatt, Switzerland",
    date: "December 27 – January 2",
    price: "1250",
  },
  {
    id: 2,
    name: "Winter Escape in Lapland",
    destination: "Rovaniemi, Finland",
    date: "December 20 – December 26",
    price: "1800",
  },
  {
    id: 3,
    name: "New Year in Vienna",
    destination: "Vienna, Austria",
    date: "December 29 – January 3",
    price: "850",
  },
  {
    id: 4,
    name: "Alpine Christmas Retreat",
    destination: "Innsbruck, Austria",
    date: "December 22 – December 28",
    price: "1100",
  },
  {
    id: 5,
    name: "Magical Winter in Prague",
    destination: "Prague, Czech Republic",
    date: "December 26 – January 1",
    price: "950",
  },
  {
    id: 6,
    name: "New Year in the Dolomites",
    destination: "Cortina d'Ampezzo, Italy",
    date: "December 30 – January 5",
    price: "1450",
  },
];

export function getTripsData() {

    return trips;

}

export function findSpecificTrip(id: string) {

   const foundedTrip = trips.find((trip) => { 

    return String(trip.id) === id;

   });

   return foundedTrip;

}