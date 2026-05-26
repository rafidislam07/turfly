import { Match, Player, Review, Turf } from "@/lib/types";

const reviews: Review[] = [
  {
    id: "r1",
    userName: "Arif",
    rating: 4.8,
    turfQuality: 5,
    lighting: 5,
    value: 4,
    facilities: 4,
    comment: "Fast booking desk, clean pitch, and enough sideline space for subs.",
    createdAt: "2026-05-21"
  },
  {
    id: "r2",
    userName: "Muntasir",
    rating: 4.4,
    turfQuality: 4,
    lighting: 5,
    value: 4,
    facilities: 4,
    comment: "Lights are strong for late games. Parking fills up after 8 PM though.",
    createdAt: "2026-05-19"
  },
  {
    id: "r3",
    userName: "Siam",
    rating: 4.1,
    turfQuality: 4,
    lighting: 4,
    value: 4,
    facilities: 3,
    comment: "Good casual setup in Mirpur. Washroom could be better maintained.",
    createdAt: "2026-05-17"
  },
  {
    id: "r4",
    userName: "Shadman",
    rating: 4.7,
    turfQuality: 5,
    lighting: 4,
    value: 4,
    facilities: 5,
    comment: "Changing room is better than most places in Banani and the turf feels fresh.",
    createdAt: "2026-05-15"
  },
  {
    id: "r5",
    userName: "Rafi",
    rating: 3.9,
    turfQuality: 4,
    lighting: 4,
    value: 3,
    facilities: 4,
    comment: "Decent pitch for small-sided matches, but price is slightly high for weekdays.",
    createdAt: "2026-05-14"
  },
  {
    id: "r6",
    userName: "Nafis",
    rating: 4.5,
    turfQuality: 5,
    lighting: 4,
    value: 4,
    facilities: 4,
    comment: "Smooth surface and disciplined management. Warm-up area is a plus.",
    createdAt: "2026-05-13"
  },
  {
    id: "r7",
    userName: "Nabil",
    rating: 4.2,
    turfQuality: 4,
    lighting: 4,
    value: 4,
    facilities: 4,
    comment: "Reliable turf for weekly office games. Staff are responsive on arrival.",
    createdAt: "2026-05-12"
  },
  {
    id: "r8",
    userName: "Rayhan",
    rating: 4.9,
    turfQuality: 5,
    lighting: 5,
    value: 5,
    facilities: 4,
    comment: "Probably the best all-round option in Uttara right now for 7v7.",
    createdAt: "2026-05-10"
  }
];

export const turfs: Turf[] = [
  {
    id: "turf-1",
    name: "Mirpur Arena Turf",
    area: "Mirpur",
    address: "Section 10, Mirpur, Dhaka",
    distanceKm: 2.8,
    pricePerHour: 2500,
    rating: 4.6,
    reviewCount: 42,
    formats: ["5v5", "6v6"],
    facilities: ["parking", "washroom", "lights"],
    openingHours: "8:00 AM - 1:00 AM",
    images: ["North touchline view", "Night lights view", "Entry and waiting zone"],
    ratingBreakdown: {
      turfQuality: 4.7,
      lighting: 4.8,
      value: 4.4,
      facilities: 4.2,
      management: 4.5
    },
    reviews: [reviews[0], reviews[2]]
  },
  {
    id: "turf-2",
    name: "Banani Football Hub",
    area: "Banani",
    address: "Road 11, Banani, Dhaka",
    distanceKm: 4.1,
    pricePerHour: 3200,
    rating: 4.5,
    reviewCount: 37,
    formats: ["5v5", "6v6"],
    facilities: ["parking", "changing room", "lights"],
    openingHours: "7:00 AM - 12:00 AM",
    images: ["Center circle view", "Player bench side", "Reception desk"],
    ratingBreakdown: {
      turfQuality: 4.6,
      lighting: 4.5,
      value: 4.1,
      facilities: 4.6,
      management: 4.4
    },
    reviews: [reviews[1], reviews[3]]
  },
  {
    id: "turf-3",
    name: "Bashundhara KickPoint",
    area: "Bashundhara",
    address: "Block C, Bashundhara R/A, Dhaka",
    distanceKm: 5.6,
    pricePerHour: 2800,
    rating: 4.2,
    reviewCount: 25,
    formats: ["5v5", "7v7"],
    facilities: ["washroom", "changing room", "lights"],
    openingHours: "9:00 AM - 12:00 AM",
    images: ["Full pitch wide shot", "Goal line angle", "Stairs to rooftop turf"],
    ratingBreakdown: {
      turfQuality: 4.3,
      lighting: 4.1,
      value: 4,
      facilities: 4.2,
      management: 4.2
    },
    reviews: [reviews[4]]
  },
  {
    id: "turf-4",
    name: "Dhanmondi Turf Station",
    area: "Dhanmondi",
    address: "Road 27, Dhanmondi, Dhaka",
    distanceKm: 3.4,
    pricePerHour: 3000,
    rating: 4.4,
    reviewCount: 31,
    formats: ["5v5", "6v6", "7v7"],
    facilities: ["parking", "washroom", "changing room", "lights"],
    openingHours: "7:30 AM - 1:00 AM",
    images: ["Penalty box view", "Sideline seating", "Locker corner"],
    ratingBreakdown: {
      turfQuality: 4.5,
      lighting: 4.4,
      value: 4.2,
      facilities: 4.6,
      management: 4.1
    },
    reviews: [reviews[5]]
  },
  {
    id: "turf-5",
    name: "Uttara Pro Turf",
    area: "Uttara",
    address: "Sector 7, Uttara, Dhaka",
    distanceKm: 8.9,
    pricePerHour: 3400,
    rating: 4.8,
    reviewCount: 54,
    formats: ["6v6", "7v7"],
    facilities: ["parking", "washroom", "changing room", "lights"],
    openingHours: "6:30 AM - 1:00 AM",
    images: ["Wide format pitch", "Covered spectator zone", "Main gate"],
    ratingBreakdown: {
      turfQuality: 4.9,
      lighting: 4.8,
      value: 4.5,
      facilities: 4.7,
      management: 4.8
    },
    reviews: [reviews[7]]
  },
  {
    id: "turf-6",
    name: "Mohammadpur Five-A-Side",
    area: "Mohammadpur",
    address: "Town Hall Road, Mohammadpur, Dhaka",
    distanceKm: 4.7,
    pricePerHour: 2300,
    rating: 4.1,
    reviewCount: 19,
    formats: ["5v5"],
    facilities: ["washroom", "lights"],
    openingHours: "8:00 AM - 11:30 PM",
    images: ["Compact pitch view", "Goalkeeper end", "Entrance stairs"],
    ratingBreakdown: {
      turfQuality: 4.1,
      lighting: 4.2,
      value: 4.3,
      facilities: 3.7,
      management: 4
    },
    reviews: [reviews[6]]
  },
  {
    id: "turf-7",
    name: "Gulshan Weekend Grounds",
    area: "Gulshan",
    address: "Link Road, Gulshan 2, Dhaka",
    distanceKm: 6.2,
    pricePerHour: 3600,
    rating: 4.3,
    reviewCount: 22,
    formats: ["5v5", "6v6"],
    facilities: ["parking", "changing room", "lights"],
    openingHours: "7:00 AM - 12:30 AM",
    images: ["Stadium-style sideline", "Roof cover", "Reception counter"],
    ratingBreakdown: {
      turfQuality: 4.4,
      lighting: 4.5,
      value: 3.8,
      facilities: 4.3,
      management: 4.3
    },
    reviews: []
  },
  {
    id: "turf-8",
    name: "Farmgate Street Football",
    area: "Farmgate",
    address: "Tejgaon Link, Farmgate, Dhaka",
    distanceKm: 2.1,
    pricePerHour: 2400,
    rating: 4.0,
    reviewCount: 16,
    formats: ["5v5", "6v6"],
    facilities: ["washroom", "lights"],
    openingHours: "8:30 AM - 12:00 AM",
    images: ["Main half-space angle", "Bleacher view", "Roof mesh detail"],
    ratingBreakdown: {
      turfQuality: 4,
      lighting: 4.1,
      value: 4.1,
      facilities: 3.6,
      management: 4
    },
    reviews: []
  }
];

export const matches: Match[] = [
  {
    id: "match-1",
    turfId: "turf-1",
    turfName: "Mirpur Arena Turf",
    area: "Mirpur",
    date: "2026-05-28",
    startTime: "8:00 PM",
    endTime: "9:30 PM",
    format: "6v6",
    skillLevel: "Casual",
    playersNeeded: 12,
    playersJoined: 9,
    costPerPlayer: 300,
    hostName: "Hasib",
    notes: "Bring dark and light jerseys. Small group chat placeholder after join.",
    status: "Open"
  },
  {
    id: "match-2",
    turfId: "turf-2",
    turfName: "Banani Football Hub",
    area: "Banani",
    date: "2026-05-29",
    startTime: "10:00 PM",
    endTime: "11:00 PM",
    format: "5v5",
    skillLevel: "Competitive",
    playersNeeded: 10,
    playersJoined: 8,
    costPerPlayer: 380,
    hostName: "Tahmid",
    notes: "Short, intense game. Please be on time for balanced teams.",
    status: "Open"
  },
  {
    id: "match-3",
    turfId: "turf-3",
    turfName: "Bashundhara KickPoint",
    area: "Bashundhara",
    date: "2026-05-30",
    startTime: "7:30 PM",
    endTime: "9:00 PM",
    format: "7v7",
    skillLevel: "Beginner",
    playersNeeded: 14,
    playersJoined: 11,
    costPerPlayer: 260,
    hostName: "Fahim",
    notes: "Open to students and first-timers. Friendly pace.",
    status: "Open"
  },
  {
    id: "match-4",
    turfId: "turf-4",
    turfName: "Dhanmondi Turf Station",
    area: "Dhanmondi",
    date: "2026-05-31",
    startTime: "6:00 PM",
    endTime: "7:30 PM",
    format: "7v7",
    skillLevel: "Casual",
    playersNeeded: 14,
    playersJoined: 14,
    costPerPlayer: 285,
    hostName: "Imran",
    notes: "Filled but waitlist is open in the next phase.",
    status: "Filled"
  },
  {
    id: "match-5",
    turfId: "turf-5",
    turfName: "Uttara Pro Turf",
    area: "Uttara",
    date: "2026-06-01",
    startTime: "9:00 PM",
    endTime: "10:30 PM",
    format: "6v6",
    skillLevel: "Competitive",
    playersNeeded: 12,
    playersJoined: 7,
    costPerPlayer: 340,
    hostName: "Nayeem",
    notes: "Need two defenders and a keeper if possible.",
    status: "Open"
  },
  {
    id: "match-6",
    turfId: "turf-6",
    turfName: "Mohammadpur Five-A-Side",
    area: "Mohammadpur",
    date: "2026-06-02",
    startTime: "8:30 PM",
    endTime: "9:30 PM",
    format: "5v5",
    skillLevel: "Casual",
    playersNeeded: 10,
    playersJoined: 6,
    costPerPlayer: 250,
    hostName: "Badhon",
    notes: "Weekly neighbourhood run. New players welcome.",
    status: "Open"
  }
];

export const playerProfile: Player = {
  id: "player-1",
  name: "Rafid Hasan",
  area: "Dhanmondi",
  positions: ["CM", "RB", "LW"],
  skillLevel: "Casual",
  availability: "Weeknights after 7 PM, Friday mornings",
  matchesPlayed: 38,
  reliability: 92
};

export const areaOptions = Array.from(new Set(turfs.map((turf) => turf.area)));
