
const trips = [
  {
    id: 1,
    title: "Christmas Under the Matterhorn",
    name: "Christmas in Zermatt",
    destination: "Zermatt, Switzerland",
    date: "December 27 – January 2",
    price: "1250",
    additionalInfo:
      "Zermatt is a charming Swiss alpine village located at the foot of the famous Matterhorn mountain. Known for its breathtaking snowy landscapes, traditional wooden chalets, and world-class ski resorts, it offers a magical Christmas atmosphere. Visitors can enjoy skiing, snowboarding, scenic mountain railway journeys, and cozy evenings in traditional alpine restaurants.",
  },
  {
    id: 2,
    title: "Discover the Magic of Lapland",
    name: "Winter Escape in Lapland",
    destination: "Rovaniemi, Finland",
    date: "December 20 – December 26",
    price: "1800",
    additionalInfo:
      "Rovaniemi is the official hometown of Santa Claus, making it one of the most magical winter destinations in the world. Located in Finnish Lapland, it offers unforgettable experiences such as reindeer sleigh rides, husky safaris, snowmobile adventures, and the chance to witness the Northern Lights. Visitors can also explore Santa Claus Village and experience the beauty of Arctic winter landscapes.",
  },
  {
    id: 3,
    title: "Celebrate Among Vienna's Lights",
    name: "New Year in Vienna",
    destination: "Vienna, Austria",
    date: "December 29 – January 3",
    price: "850",
    additionalInfo:
      "Vienna is famous for its elegant architecture, imperial palaces, classical music, and traditional Christmas markets. During the winter season, the city transforms into a festive destination filled with sparkling decorations, ice skating areas, and seasonal food markets. Visitors can explore Schönbrunn Palace, enjoy traditional Viennese coffee houses, and celebrate New Year's Eve surrounded by the city's beautiful historic streets.",
  },
  {
    id: 4,
    title: "A Christmas in the Austrian Alps",
    name: "Alpine Christmas Retreat",
    destination: "Innsbruck, Austria",
    date: "December 22 – December 28",
    price: "1100",
    additionalInfo:
      "Innsbruck is a beautiful Austrian city surrounded by the dramatic peaks of the Alps. It combines historic architecture with spectacular mountain scenery, creating a perfect winter getaway. Visitors can explore traditional Christmas markets, take cable cars to panoramic mountain viewpoints, enjoy winter sports, and discover the charming Old Town with its famous Golden Roof.",
  },
  {
    id: 5,
    title: "A Fairytale Winter in Prague",
    name: "Magical Winter in Prague",
    destination: "Prague, Czech Republic",
    date: "December 26 – January 1",
    price: "950",
    additionalInfo:
      "Prague is a fairytale-like city known for its medieval architecture, cobblestone streets, and beautiful historic squares. During winter, the city becomes especially charming with festive lights, Christmas markets, and seasonal decorations. Visitors can explore Prague Castle, walk across the famous Charles Bridge, enjoy traditional Czech cuisine, and experience the lively New Year's celebrations in the city center.",
  },
  {
    id: 6,
    title: "New Year's Magic in the Dolomites",
    name: "New Year in the Dolomites",
    destination: "Cortina d'Ampezzo, Italy",
    date: "December 30 – January 5",
    price: "1450",
    additionalInfo:
      "Cortina d'Ampezzo is a stunning mountain resort located in the Italian Dolomites, surrounded by dramatic limestone peaks and beautiful alpine scenery. It is a popular destination for winter sports, offering excellent skiing, snowboarding, and scenic mountain trails. Visitors can also enjoy traditional Italian mountain cuisine, explore the elegant town center, and celebrate New Year's Eve in a breathtaking alpine setting.",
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