const bnbdata = [
  {
    id: 1,
    title: "Luxury Heritage Villa with Private Pool",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    price: 15500,
    address: "Umaid Bhawan Road, Jodhpur",
    country: "India",
    description:
      "Experience royal living in this restored 19th-century villa featuring hand-carved stone walls and a temperature-controlled courtyard pool.",
  },
  {
    id: 2,
    title: "Modern Glass House Overlooking the Valley",
    image:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80",
    price: 12000,
    address: "Upper Dharamshala, Himachal Pradesh",
    country: "India",
    description:
      "Floor-to-ceiling glass walls offer a 270-degree view of the Dhauladhar range. Perfect for writers and nature lovers seeking solitude.",
  },
  {
    id: 3,
    title: "Santorini Sunset Suite",
    image:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80",
    price: 28000,
    address: "Oia, Santorini",
    country: "Greece",
    description:
      "A stunning whitewashed cave house perched on the cliffs of Oia, featuring a private hot tub and world-famous sunset views.",
  },
  {
    id: 4,
    title: "Tropical Beachfront Eco-Resort",
    image:
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
    price: 8500,
    address: "Radhanagar Beach, Havelock Island",
    country: "India",
    description:
      "Sustainable luxury at its best. Walk directly from your teakwood cabin onto the white sands of Asia's best beach.",
  },
  {
    id: 5,
    title: "Chalet in the Swiss Alps",
    image:
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80",
    price: 45000,
    address: "Zermatt Village",
    country: "Switzerland",
    description:
      "A cozy, high-end mountain retreat with a roaring fireplace and direct ski-in/ski-out access to the Matterhorn slopes.",
  },
  {
    id: 6,
    title: "Traditional Riadh with Courtyard Pool",
    image:
      "https://images.unsplash.com/photo-1539635278303-d4002c07dee3?auto=format&fit=crop&w=800&q=80",
    price: 9200,
    address: "Medina, Marrakech",
    country: "Morocco",
    description:
      "An oasis of calm in the heart of the bustling Medina, decorated with intricate Zellige tiles and aromatic citrus trees.",
  },
  {
    id: 7,
    title: "Goan Portuguese Mansion",
    image:
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80",
    price: 18000,
    address: "Assagao, North Goa",
    country: "India",
    description:
      "A vibrant 4-bedroom colonial mansion with high ceilings, oyster-shell windows, and a lush garden perfect for family brunches.",
  },
  {
    id: 8,
    title: "Minimalist Desert Oasis",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
    price: 22500,
    address: "Joshua Tree, California",
    country: "USA",
    description:
      "Architectural masterpiece blending into the desert landscape. Includes an outdoor stargazing deck and a saltwater pool.",
  },
  {
    id: 9,
    title: "Treehouse overlooking Rainforest",
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
    price: 11000,
    address: "Ubud, Bali",
    country: "Indonesia",
    description:
      "Elevate your stay in this luxury bamboo structure nestled in the jungle canopy. Wake up to the sounds of the Ayung River.",
  },
  {
    id: 10,
    title: "French Countryside Chateau",
    image:
      "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=800&q=80",
    price: 55000,
    address: "Loire Valley, Provence",
    country: "France",
    description:
      "Live like royalty in this historic estate featuring a private vineyard, manicured gardens, and a grand ballroom.",
  },
  {
    id: 11,
    title: "Penthouse with Skyline View",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    price: 32000,
    address: "Manhattan, New York",
    country: "USA",
    description:
      "A sleek, modern apartment in the sky with a wrap-around balcony offering views of the Empire State Building.",
  },
  {
    id: 12,
    title: "Cozy Log Cabin by the Lake",
    image:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80",
    price: 7500,
    address: "Lake Tahoe, Nevada",
    country: "USA",
    description:
      "Rustic charm meets modern luxury. Enjoy private lake access, a stone fire pit, and premium leather furnishings.",
  },
  {
    id: 13,
    title: "Floating Bamboo Villa",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80",
    price: 14000,
    address: "Phuket Coast",
    country: "Thailand",
    description:
      "A unique overwater stay with glass-bottom floors in the bedroom to watch the marine life beneath you.",
  },
  {
    id: 14,
    title: "Renaissance Apartment",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80",
    price: 19500,
    address: "Florence City Centre",
    country: "Italy",
    description:
      "Stay in a living museum with original 16th-century frescoes on the ceiling and views of the Duomo from your window.",
  },
  {
    id: 15,
    title: "Himalayan Stone Cottage",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    price: 6800,
    address: "Manali, Himachal Pradesh",
    country: "India",
    description:
      "A quaint and cozy stone cottage surrounded by apple orchards and snow-capped peaks. Includes a wood-fired pizza oven.",
  },
  {
    id: 16,
    title: "Ultra-Modern Cliffside Studio",
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
    price: 21000,
    address: "Cape Town Coast",
    country: "South Africa",
    description:
      "Bold architecture meets the Atlantic Ocean. This studio offers a minimalist aesthetic with maximum views.",
  },
  {
    id: 17,
    title: "Kyoto Machiya (Townhouse)",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    price: 16000,
    address: "Gion District, Kyoto",
    country: "Japan",
    description:
      "A traditional wooden townhouse featuring Tatami rooms, a Zen rock garden, and a hinoki wood soaking tub.",
  },
  {
    id: 18,
    title: "Safari Tent in the Wild",
    image:
      "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&w=800&q=80",
    price: 35000,
    address: "Maasai Mara",
    country: "Kenya",
    description:
      "Glamping at its finest. Enjoy a 5-star suite under canvas with gourmet dining and guided sunrise safari drives.",
  },
  {
    id: 19,
    title: "Victorian Mansion",
    image:
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80",
    price: 26000,
    address: "Kensington, London",
    country: "UK",
    description:
      "Elegant and sophisticated, this grand home features a private library, velvet interiors, and a classic London garden.",
  },
  {
    id: 20,
    title: "Private Island Overwater Bungalow",
    image:
      "https://images.unsplash.com/photo-1506929197327-fb87b3ee5f91?auto=format&fit=crop&w=800&q=80",
    price: 85000,
    address: "Bora Bora",
    country: "French Polynesia",
    description:
      "The ultimate bucket-list stay. Turquoise waters right at your doorstep, private butler service, and total seclusion.",
  },
];

export default bnbdata;
