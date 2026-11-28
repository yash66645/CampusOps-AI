export type DemoPlaceCategory =
  | "Cinema Halls"
  | "Shopping Malls"
  | "Schools & Colleges"
  | "Restaurants & Cafeterias"
  | "Hospitals"
  | "Hotels"
  | "Parks & Gardens"
  | "Bus & Railway Stations"
  | "Public Washrooms"
  | "Other Public Places";

export type DemoPlaceReview = {
  reviewer: string;
  rating: number;
  text: string;
  date: string;
};

export type DemoPlaceComplaint = {
  issue: string;
  status: "Resolved" | "In progress" | "Awaiting review";
  date: string;
};

export type DemoCampusPlace = {
  id: string;
  name: string;
  category: DemoPlaceCategory;
  city: string;
  location: string;
  description: string;
  openingHours: string;
  cleanlinessRating: number;
  reviews: DemoPlaceReview[];
  complaints: DemoPlaceComplaint[];
};

/** Fictional records for the in-app illustrative dataset; not verified visitor information. */
// Review counts are derived from reviews.length so displayed totals stay in sync with each list.
type IndianPublicPlaceSeed = {
  id: string;
  name: string;
  category: DemoPlaceCategory;
  city: string;
  location: string;
  description: string;
  openingHours: string;
  cleanlinessRating: number;
  reviewers: [string, string];
  reviewRatings: [number, number];
  reviewTexts: [string, string];
  complaint: string;
  complaintStatus: DemoPlaceComplaint["status"];
};

const indianPublicPlaceSeeds: IndianPublicPlaceSeed[] = [
  {
    id: "cityview-multiplex-noida",
    name: "CityView Multiplex",
    category: "Cinema Halls",
    city: "Noida",
    location: "Sector 18 · Atta Market Road",
    description: "A fictional neighbourhood cinema with multiple screens and a shared foyer.",
    openingHours: "Daily, 10:00 AM–11:30 PM",
    cleanlinessRating: 4.3,
    reviewers: ["Aarohi K.", "Ritvik S."],
    reviewRatings: [4, 5],
    reviewTexts: [
      "The lobby looked tidy before the evening show.",
      "Seats and walkways were in good condition during our visit.",
    ],
    complaint: "A popcorn spill was noted near screen two.",
    complaintStatus: "Resolved",
  },
  {
    id: "silver-screen-mumbai",
    name: "SilverScreen Cinemas",
    category: "Cinema Halls",
    city: "Mumbai",
    location: "Andheri East · Crescent Plaza",
    description: "A fictional city cinema with a compact lobby and several auditoriums.",
    openingHours: "Daily, 9:30 AM–11:45 PM",
    cleanlinessRating: 4.5,
    reviewers: ["Mira D.", "Ahan P."],
    reviewRatings: [5, 4],
    reviewTexts: [
      "The entrance and common areas were clean and easy to navigate.",
      "The auditorium was neat, though the foyer was busy after the show.",
    ],
    complaint: "A bin near the ticket counter needed clearing.",
    complaintStatus: "In progress",
  },
  {
    id: "metrosquare-mall-greater-noida",
    name: "MetroSquare Mall",
    category: "Shopping Malls",
    city: "Greater Noida",
    location: "Knowledge Park · City Centre Road",
    description: "A fictional shopping centre with a food court and indoor public seating.",
    openingHours: "Daily, 10:00 AM–10:00 PM",
    cleanlinessRating: 4.2,
    reviewers: ["Ira M.", "Devansh R."],
    reviewRatings: [4, 4],
    reviewTexts: [
      "The main corridors were clear and the seating areas were orderly.",
      "The food court was clean earlier in the day.",
    ],
    complaint: "A washroom hand-dryer was reported out of service.",
    complaintStatus: "Awaiting review",
  },
  {
    id: "riverwalk-centre-pune",
    name: "Riverwalk Centre",
    category: "Shopping Malls",
    city: "Pune",
    location: "Kalyani Nagar · River Road",
    description: "A fictional retail and dining centre with an open-air courtyard.",
    openingHours: "Daily, 10:30 AM–10:00 PM",
    cleanlinessRating: 4.6,
    reviewers: ["Sana J.", "Neil T."],
    reviewRatings: [5, 4],
    reviewTexts: [
      "The courtyard tables were wiped down between busy periods.",
      "Common areas felt fresh and the bins were not overflowing.",
    ],
    complaint: "Rainwater was tracked into the west entrance.",
    complaintStatus: "Resolved",
  },
  {
    id: "greenfield-school-delhi",
    name: "Greenfield Public School",
    category: "Schools & Colleges",
    city: "Delhi",
    location: "Dwarka · Sector 12",
    description:
      "A fictional school campus with classrooms, a library, and shared activity spaces.",
    openingHours: "Weekdays, 7:30 AM–4:00 PM",
    cleanlinessRating: 4.1,
    reviewers: ["Kavya N.", "Armaan B."],
    reviewRatings: [4, 4],
    reviewTexts: [
      "Classrooms were orderly at the start of the school day.",
      "The shared corridor was clean, with supplies available near the sinks.",
    ],
    complaint: "A classroom bin was reported full after an event.",
    complaintStatus: "In progress",
  },
  {
    id: "meridian-institute-bengaluru",
    name: "Meridian Institute",
    category: "Schools & Colleges",
    city: "Bengaluru",
    location: "Whitefield · Lake Road",
    description: "A fictional higher-education campus with labs and student common areas.",
    openingHours: "Weekdays, 8:00 AM–7:00 PM",
    cleanlinessRating: 4.4,
    reviewers: ["Aditi V.", "Kabir L."],
    reviewRatings: [5, 4],
    reviewTexts: [
      "The lab benches were clear before our afternoon session.",
      "The student lounge was comfortable and mostly tidy.",
    ],
    complaint: "A tap in the east-block washroom was reported dripping.",
    complaintStatus: "Awaiting review",
  },
  {
    id: "spice-garden-lucknow",
    name: "Spice Garden Restaurant",
    category: "Restaurants & Cafeterias",
    city: "Lucknow",
    location: "Gomti Nagar · Riverside Walk",
    description: "A fictional family restaurant with indoor dining and a covered patio.",
    openingHours: "Daily, 11:00 AM–10:30 PM",
    cleanlinessRating: 4.5,
    reviewers: ["Naina P.", "Yash M."],
    reviewRatings: [5, 4],
    reviewTexts: [
      "Our table was clean when we were seated, and the dining room felt neat.",
      "Staff cleared dishes promptly during the lunch rush.",
    ],
    complaint: "A floor section near the patio needed attention after rain.",
    complaintStatus: "Resolved",
  },
  {
    id: "copper-kettle-hyderabad",
    name: "Copper Kettle Cafe",
    category: "Restaurants & Cafeterias",
    city: "Hyderabad",
    location: "Madhapur · Orchard Avenue",
    description: "A fictional cafe with counter service, shared tables, and a small terrace.",
    openingHours: "Daily, 8:00 AM–9:30 PM",
    cleanlinessRating: 4.0,
    reviewers: ["Tara R.", "Samar Q."],
    reviewRatings: [4, 4],
    reviewTexts: [
      "The counters were clean, although a few tables needed wiping.",
      "The terrace was pleasant once the lunch crowd had cleared.",
    ],
    complaint: "Used cups were left on a terrace table.",
    complaintStatus: "In progress",
  },
  {
    id: "sunrise-community-hospital-jaipur",
    name: "Sunrise Community Hospital",
    category: "Hospitals",
    city: "Jaipur",
    location: "Vaishali Nagar · Central Avenue",
    description:
      "A fictional community hospital with outpatient clinics and a public waiting area.",
    openingHours: "Open 24 hours",
    cleanlinessRating: 4.2,
    reviewers: ["Reva S.", "Omar K."],
    reviewRatings: [4, 4],
    reviewTexts: [
      "The waiting room was orderly during the morning appointment period.",
      "The entrance area was clean and signage made facilities easy to find.",
    ],
    complaint: "A soap dispenser in the outpatient washroom needed refilling.",
    complaintStatus: "Resolved",
  },
  {
    id: "asterfield-care-noida",
    name: "Asterfield Care Centre",
    category: "Hospitals",
    city: "Noida",
    location: "Sector 62 · Knowledge Boulevard",
    description: "A fictional care centre with consultation rooms and a family waiting lounge.",
    openingHours: "Open 24 hours",
    cleanlinessRating: 4.3,
    reviewers: ["Maya C.", "Rohan D."],
    reviewRatings: [4, 5],
    reviewTexts: [
      "The reception and seating area were neat during my visit.",
      "The floors looked clean and the public facilities were easy to locate.",
    ],
    complaint: "A waste bin near the north lobby was reported full.",
    complaintStatus: "Awaiting review",
  },
  {
    id: "urbanstay-hotel-pune",
    name: "UrbanStay Hotel",
    category: "Hotels",
    city: "Pune",
    location: "Viman Nagar · Skyway Lane",
    description: "A fictional business hotel with a lobby lounge and all-day dining room.",
    openingHours: "Open 24 hours",
    cleanlinessRating: 4.4,
    reviewers: ["Leena W.", "Rishi A."],
    reviewRatings: [5, 4],
    reviewTexts: [
      "The lobby seating and entrance were well kept on arrival.",
      "Breakfast tables were cleared regularly during the morning service.",
    ],
    complaint: "A lobby-side table needed cleaning after a beverage spill.",
    complaintStatus: "Resolved",
  },
  {
    id: "blue-banyan-residency-bengaluru",
    name: "Blue Banyan Residency",
    category: "Hotels",
    city: "Bengaluru",
    location: "Indiranagar · 12th Main",
    description: "A fictional boutique hotel with a courtyard, guest lounge, and cafe.",
    openingHours: "Open 24 hours",
    cleanlinessRating: 4.1,
    reviewers: ["Simran G.", "Adil F."],
    reviewRatings: [4, 4],
    reviewTexts: [
      "The courtyard was calm and generally tidy in the afternoon.",
      "The cafe area was clean, with a few crumbs around the busy tables.",
    ],
    complaint: "Leaves had gathered near the courtyard drain.",
    complaintStatus: "In progress",
  },
  {
    id: "lakeview-park-bengaluru",
    name: "Lakeview Park",
    category: "Parks & Gardens",
    city: "Bengaluru",
    location: "Jayanagar · 4th Block",
    description: "A fictional neighbourhood park with walking paths and shaded benches.",
    openingHours: "Daily, 5:00 AM–9:00 PM",
    cleanlinessRating: 4.7,
    reviewers: ["Pihu R.", "Neil S."],
    reviewRatings: [5, 5],
    reviewTexts: [
      "The walking path was clear and the benches looked cared for.",
      "The garden edges were tidy during the morning visit.",
    ],
    complaint: "A damaged litter bin was noted beside the southern path.",
    complaintStatus: "Awaiting review",
  },
  {
    id: "saffron-gardens-jaipur",
    name: "Saffron Gardens",
    category: "Parks & Gardens",
    city: "Jaipur",
    location: "Malviya Nagar · Greenway Road",
    description: "A fictional public garden with lawns, a play area, and open seating.",
    openingHours: "Daily, 5:30 AM–8:30 PM",
    cleanlinessRating: 4.3,
    reviewers: ["Rhea M.", "Aman J."],
    reviewRatings: [4, 5],
    reviewTexts: [
      "The lawns were neat and the play area was clear in the morning.",
      "Bins near the entrance were easy to find and not overflowing.",
    ],
    complaint: "Dry leaves had collected around the east gate.",
    complaintStatus: "Resolved",
  },
  {
    id: "central-railway-plaza-mumbai",
    name: "Central Railway Plaza",
    category: "Bus & Railway Stations",
    city: "Mumbai",
    location: "Dadar · West Concourse",
    description: "A fictional transit plaza with waiting areas and passenger amenities.",
    openingHours: "Open 24 hours",
    cleanlinessRating: 3.9,
    reviewers: ["Aarav P.", "Zara L."],
    reviewRatings: [4, 3],
    reviewTexts: [
      "The concourse was clear, though bins filled quickly around peak time.",
      "The waiting area was usable but could use more frequent floor checks.",
    ],
    complaint: "A platform-side bin was reported overflowing during the evening rush.",
    complaintStatus: "In progress",
  },
  {
    id: "citylink-bus-terminal-lucknow",
    name: "CityLink Bus Terminal",
    category: "Bus & Railway Stations",
    city: "Lucknow",
    location: "Alambagh · Terminal Road",
    description: "A fictional bus terminal with covered platforms and passenger seating.",
    openingHours: "Open 24 hours",
    cleanlinessRating: 4.2,
    reviewers: ["Nikhil T.", "Sana B."],
    reviewRatings: [4, 4],
    reviewTexts: [
      "The covered waiting area was tidy during the midday visit.",
      "Seating was in good shape and the main walkway was clear.",
    ],
    complaint: "A wash area near bay three needed a fresh mop.",
    complaintStatus: "Resolved",
  },
  {
    id: "civicsquare-washrooms-delhi",
    name: "CivicSquare Public Washrooms",
    category: "Public Washrooms",
    city: "Delhi",
    location: "Connaught Place · Outer Circle",
    description: "A fictional managed public washroom beside a busy pedestrian plaza.",
    openingHours: "Daily, 6:00 AM–10:00 PM",
    cleanlinessRating: 3.8,
    reviewers: ["Mihika D.", "Kunal V."],
    reviewRatings: [4, 3],
    reviewTexts: [
      "The entry area was clean, though one sink needed attention.",
      "Facilities were open and usable during the afternoon.",
    ],
    complaint: "A basin tap was reported loose near the accessible stall.",
    complaintStatus: "Awaiting review",
  },
  {
    id: "market-lane-washroom-hyderabad",
    name: "Market Lane Public Washroom",
    category: "Public Washrooms",
    city: "Hyderabad",
    location: "Charminar · Laad Bazaar Approach",
    description: "A fictional public facility serving a pedestrian market district.",
    openingHours: "Daily, 7:00 AM–9:00 PM",
    cleanlinessRating: 4.0,
    reviewers: ["Ishita N.", "Farhan R."],
    reviewRatings: [4, 4],
    reviewTexts: [
      "The washroom was stocked and the floor was dry on arrival.",
      "The facility was easy to find and looked recently cleaned.",
    ],
    complaint: "A soap dispenser needed a refill near the main entrance.",
    complaintStatus: "Resolved",
  },
  {
    id: "civic-hub-jaipur",
    name: "Civic Hub Community Hall",
    category: "Other Public Places",
    city: "Jaipur",
    location: "Mansarovar · Community Circle",
    description: "A fictional community venue with a multipurpose hall and public seating.",
    openingHours: "Daily, 8:00 AM–9:00 PM",
    cleanlinessRating: 4.3,
    reviewers: ["Aanya P.", "Dhruv M."],
    reviewRatings: [4, 5],
    reviewTexts: [
      "The seating was arranged neatly before the community event.",
      "The entrance and shared hall were clean after the morning program.",
    ],
    complaint: "A stack of event cups was left near the side entrance.",
    complaintStatus: "In progress",
  },
  {
    id: "harbourwalk-pavilion-mumbai",
    name: "Harbourwalk Pavilion",
    category: "Other Public Places",
    city: "Mumbai",
    location: "Bandra East · Harbour Promenade",
    description: "A fictional public pavilion with sheltered seating and a promenade lookout.",
    openingHours: "Daily, 6:00 AM–10:00 PM",
    cleanlinessRating: 4.1,
    reviewers: ["Mahi S.", "Rudra K."],
    reviewRatings: [4, 4],
    reviewTexts: [
      "The seating area was tidy during the early evening walk.",
      "The promenade was clear, with a few leaves near the pavilion steps.",
    ],
    complaint: "Litter was noted beside the east-side bench.",
    complaintStatus: "Resolved",
  },
];

function createIndianPublicPlace(seed: IndianPublicPlaceSeed): DemoCampusPlace {
  const { reviewers, reviewRatings, reviewTexts, complaint, complaintStatus, ...place } = seed;

  return {
    ...place,
    reviews: reviewTexts.map((text, index) => ({
      reviewer: reviewers[index],
      rating: reviewRatings[index],
      text,
      date: index === 0 ? "12 Oct 2026" : "6 Oct 2026",
    })),
    complaints: [{ issue: complaint, status: complaintStatus, date: "9 Oct 2026" }],
  };
}

export const CAMPUS_PLACE_DEMO_DATA: DemoCampusPlace[] = [
  {
    id: "central-library",
    name: "Central Library",
    category: "Schools & Colleges",
    city: "Greater Noida",
    location: "Central Campus · North Wing",
    description:
      "A multi-level study library with reading rooms, quiet desks, and shared student work areas.",
    openingHours: "Mon–Fri, 7:00 AM–10:00 PM · Weekends, 9:00 AM–6:00 PM",
    cleanlinessRating: 4.6,
    reviews: [
      {
        reviewer: "Aarav M.",
        rating: 5,
        text: "The reading tables were tidy and the study area felt well cared for.",
        date: "18 Aug 2025",
      },
      {
        reviewer: "Meera S.",
        rating: 4,
        text: "Quiet and clean overall. A few seats could use a quick wipe in the afternoon.",
        date: "12 Aug 2025",
      },
    ],
    complaints: [
      { issue: "Bins near the east entrance were full.", status: "Resolved", date: "14 Aug 2025" },
    ],
  },
  {
    id: "main-cafeteria",
    name: "Main Cafeteria",
    category: "Restaurants & Cafeterias",
    city: "Greater Noida",
    location: "Student Centre · Ground Floor",
    description:
      "The main dining hall with indoor seating, a serving counter, and a covered outdoor terrace.",
    openingHours: "Daily, 8:00 AM–8:00 PM",
    cleanlinessRating: 4.1,
    reviews: [
      {
        reviewer: "Kabir R.",
        rating: 4,
        text: "Staff cleared tables quickly during lunch, and the seating area looked good.",
        date: "20 Aug 2025",
      },
      {
        reviewer: "Nisha P.",
        rating: 4,
        text: "The counters were clean. The terrace needed attention after the lunch rush.",
        date: "16 Aug 2025",
      },
    ],
    complaints: [
      {
        issue: "A drink spill was reported near the terrace tables.",
        status: "In progress",
        date: "19 Aug 2025",
      },
    ],
  },
  {
    id: "academic-a-washroom",
    name: "Academic Block A Washroom",
    category: "Public Washrooms",
    city: "Delhi",
    location: "Academic Block A · First Floor",
    description:
      "A student washroom beside the east stairwell, with accessible stalls and handwashing sinks.",
    openingHours: "Open during building hours, 7:00 AM–9:00 PM",
    cleanlinessRating: 3.7,
    reviews: [
      {
        reviewer: "Riya T.",
        rating: 4,
        text: "Usually in good shape, though the floor can get wet near the sinks.",
        date: "21 Aug 2025",
      },
      {
        reviewer: "Dev A.",
        rating: 3,
        text: "One soap dispenser was empty when I visited in the afternoon.",
        date: "17 Aug 2025",
      },
    ],
    complaints: [
      {
        issue: "Soap dispenser refill requested by the east sinks.",
        status: "Awaiting review",
        date: "20 Aug 2025",
      },
    ],
  },
  {
    id: "computer-science-lab",
    name: "Computer Science Laboratory",
    category: "Schools & Colleges",
    city: "Greater Noida",
    location: "Technology Building · Room 204",
    description:
      "A teaching lab with workstation rows, instructor desk, and a small equipment preparation area.",
    openingHours: "Class schedule and supervised lab sessions",
    cleanlinessRating: 4.4,
    reviews: [
      {
        reviewer: "Ishaan K.",
        rating: 5,
        text: "Workstations were orderly and the desks were clear before our lab session.",
        date: "19 Aug 2025",
      },
      {
        reviewer: "Tara D.",
        rating: 4,
        text: "A clean lab. The shared whiteboard was still marked from the previous class.",
        date: "11 Aug 2025",
      },
    ],
    complaints: [
      { issue: "Whiteboard needed cleaning after class.", status: "Resolved", date: "12 Aug 2025" },
    ],
  },
  {
    id: "student-common-area",
    name: "Student Common Area",
    category: "Other Public Places",
    city: "Greater Noida",
    location: "Student Centre · Second Floor",
    description:
      "A shared lounge for students, with soft seating, charging points, and group tables.",
    openingHours: "Daily, 7:00 AM–11:00 PM",
    cleanlinessRating: 4.2,
    reviews: [
      {
        reviewer: "Anaya G.",
        rating: 4,
        text: "Comfortable place to study between classes. Tables were mostly clear.",
        date: "22 Aug 2025",
      },
      {
        reviewer: "Rehan L.",
        rating: 4,
        text: "The lounge was neat in the morning and seating was in good condition.",
        date: "15 Aug 2025",
      },
    ],
    complaints: [
      {
        issue: "A table in the west lounge needed wiping.",
        status: "Resolved",
        date: "16 Aug 2025",
      },
    ],
  },
  {
    id: "lecture-hall-b",
    name: "Lecture Hall B",
    category: "Schools & Colleges",
    city: "Greater Noida",
    location: "Academic Block B · Ground Floor",
    description:
      "A large teaching room with tiered seating, presentation equipment, and accessible front rows.",
    openingHours: "Open for scheduled classes and campus events",
    cleanlinessRating: 4.0,
    reviews: [
      {
        reviewer: "Sana F.",
        rating: 4,
        text: "Seats and aisles were clear before our morning lecture.",
        date: "20 Aug 2025",
      },
      {
        reviewer: "Arjun V.",
        rating: 4,
        text: "The room was tidy, though a few paper scraps were left near the back row.",
        date: "13 Aug 2025",
      },
    ],
    complaints: [
      {
        issue: "Paper scraps noted along the rear seating row.",
        status: "In progress",
        date: "14 Aug 2025",
      },
    ],
  },
  {
    id: "sports-complex",
    name: "Sports Complex",
    category: "Other Public Places",
    city: "Greater Noida",
    location: "West Campus · Recreation Zone",
    description:
      "Indoor courts and fitness rooms serving campus sports clubs and recreation programs.",
    openingHours: "Daily, 6:00 AM–9:30 PM",
    cleanlinessRating: 4.3,
    reviews: [
      {
        reviewer: "Mihir B.",
        rating: 4,
        text: "Court-side seating was clean and equipment was stored neatly.",
        date: "23 Aug 2025",
      },
      {
        reviewer: "Leah C.",
        rating: 5,
        text: "The fitness room looked well maintained during the evening session.",
        date: "18 Aug 2025",
      },
    ],
    complaints: [
      {
        issue: "Water tracked in near the west entrance after rain.",
        status: "Resolved",
        date: "19 Aug 2025",
      },
    ],
  },
  {
    id: "engineering-washroom",
    name: "Engineering Block Washroom",
    category: "Public Washrooms",
    city: "Greater Noida",
    location: "Engineering Block · Second Floor",
    description:
      "A shared washroom near the central lift, with multiple stalls and accessible facilities.",
    openingHours: "Open during building hours, 7:00 AM–9:00 PM",
    cleanlinessRating: 3.9,
    reviews: [
      {
        reviewer: "Pooja N.",
        rating: 4,
        text: "The area was clean during the morning. One tap was running slowly.",
        date: "22 Aug 2025",
      },
      {
        reviewer: "Neil J.",
        rating: 4,
        text: "Supplies were stocked and the floor was dry on my visit.",
        date: "17 Aug 2025",
      },
    ],
    complaints: [
      {
        issue: "Slow-flowing tap reported at the center sink.",
        status: "Awaiting review",
        date: "21 Aug 2025",
      },
    ],
  },
  {
    id: "campus-garden",
    name: "Campus Garden",
    category: "Parks & Gardens",
    city: "Greater Noida",
    location: "Central Campus · South Courtyard",
    description:
      "An outdoor green space with walking paths, shaded benches, and a small courtyard seating area.",
    openingHours: "Daily, sunrise to sunset",
    cleanlinessRating: 4.7,
    reviews: [
      {
        reviewer: "Zoya H.",
        rating: 5,
        text: "A peaceful place to take a break. Paths and benches looked clean.",
        date: "24 Aug 2025",
      },
      {
        reviewer: "Karan W.",
        rating: 5,
        text: "The courtyard was tidy and the garden beds were well looked after.",
        date: "16 Aug 2025",
      },
    ],
    complaints: [
      {
        issue: "A fallen branch was reported beside the west path.",
        status: "Resolved",
        date: "17 Aug 2025",
      },
    ],
  },
  ...indianPublicPlaceSeeds.map(createIndianPublicPlace),
];
