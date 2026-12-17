export const BOOK = "https://adidharmahotelkuta.reserveonline.id/book/444";
export const bookRoom = (id, nights = 1) => `${BOOK}?room_type_id%5B%5D=${id}&duration=${nights}`;

export const NAV = [
  ["home", "Home"],
  ["about", "About"],
  ["rooms", "Rooms"],
  ["experiences", "Experiences"],
  ["dining", "Dining"],
  ["gallery", "Gallery"],
  ["offers", "Offers"],
  ["contact", "Contact"],
];

// w × d are the room dimensions published by the hotel, in metres.
export const ROOMS = [
  { id: 1494, name: "Superior Room", img: "superior", img2: "superior2", w: 9.53, d: 3.85, size: 30, view: "Garden view", beds: "1 queen or 2 twin beds", units: 59,
    text: "A welcoming 30 m² room for couples, solo travellers and friends, with views of the tropical surroundings." },
  { id: 1495, name: "Superior With Pool Access", img: "poolaccess", img2: "poolaccess2", w: 9.53, d: 3.85, size: 30, view: "Pool view", beds: "1 queen or 2 twin beds", units: 7,
    text: "Step from your room towards the swimming pool and enjoy the relaxed rhythm of a tropical Bali escape." },
  { id: 1496, name: "Deluxe Room", img: "deluxe", img2: "deluxe2", w: 7, d: 5, size: 35, view: "Garden view", beds: "1 queen or 2 twin beds", units: 10,
    text: "A little more space and a garden outlook, with limited noise from the swimming pool." },
  { id: 1497, name: "Family Room", img: "family", img2: "family2", w: 10, d: 3.85, size: 38, view: "Garden view", beds: "2 queen, or 1 queen and 2 twin beds", units: 10,
    text: "Comfortable room for a family with up to two children, between swimming and sightseeing." },
];

export const PLACES = [
  { key: "lobby", name: "Lobby", img: "lobby", from: 0, to: 24, hours: "24 hours", text: "Reception, sofas, Wi-Fi and a money changer, watched over by the Barong, bringer of luck and prosperity." },
  { key: "gym", name: "Gym", img: "gym", from: 0, to: 24, hours: "24 hours", text: "Fit in a workout before heading out to explore Bali, or after a full day of activities." },
  { key: "cempaka", name: "Adi Cempaka", img: "chef", from: 7, to: 23, hours: "7 AM – 11 PM", text: "Breakfast from 7 until 10 AM, then lunch and dinner from 11 AM in an open-air Balinese pavilion." },
  { key: "kids", name: "Kids Corner", img: "kids", from: 7, to: 17, hours: "7 AM – 5 PM", text: "A dedicated space where little travellers can learn and play safely." },
  { key: "pool", name: "Swimming Pool", img: "poolbar", from: 8, to: 20, hours: "8 AM – 8 PM", text: "Sun loungers, shaded seating and a children’s pool, surrounded by tropical greenery." },
  { key: "bar", name: "Sunken Bar", img: "sunken", from: 11, to: 19, hours: "11 AM – 7 PM", text: "Refreshing drinks, cocktails and selected meals, right beside the water." },
];
