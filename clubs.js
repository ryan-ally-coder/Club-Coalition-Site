// Centralized Club Registry
const CLUBS_DATA = {
  "Girls Jr. Basketball": {
    id: "sports",
    name: "Girls Jr. Basketball",
    supervisor: "Marchildon, Power, Cargo-Froome, Sami Mikiluk",
    room: "Gym",
    classCode: "sports456",
    description: "Basketball team for grade 9 and 10 girls.",
    meetings: [
    {}, // Tuesday
    {}  // Friday
    ]
  },
  "Girls Sr. Basketball": {
    id: "sports",
    name: "Girls Sr. Basketball",
    supervisor: "Marchildon, Power, Cargo-Froome, Sami Mikiluk",
    room: "Gym",
    classCode: "sports456",
    description: "Basketball team for grade 11 and 12 girls.",
    meetings: [
    {}, // Tuesday
    {}  // Friday
    ]
  },
  "Varsity Girls Field Hockey": {
    id: "sports",
    name: "Varsity Girls Field Hockey",
    supervisor: "Hamilton",
    room: "Outdoor Fields", // idk yet
    classCode: "N/A",
    description: "Field hockey team for girls of any grade.",
    meetings: [
    { day: 1, time: "3:00 PM" }, // Tuesday
    { day: 4, time: "3:00 PM" }  // Friday
    ]
  },
  "Varsity Boys Soccer": {
    id: "sports",
    name: "Varsity Boys Soccer",
    supervisor: "Landriault, Garvey, Consultant: Carr",
    room: "318 and the soccer field", // idk yet
    classCode: "N/A",
    description: "Soccer team for boys of any grade. The team finished 2nd place in the championship in November and qualified for CWOSSA in June 2027.",
    meetings: [
    {}, // Tuesday
    {}  // Friday
    ]
  },
  "Boys Jr. Volleyball": {
    id: "sports",
    name: "Boys Jr. Volleyball",
    supervisor: "MacGregor",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Volleyball team for grade 9 and 10 boys.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Boys Sr. Volleyball": {
    id: "sports",
    name: "Boys Sr. Volleyball",
    supervisor: "Shortt",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Volleyball team for grade 11 and 12 boys.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Tennis": {
    id: "sports",
    name: "Tennis",
    supervisor: "Hodge, Kleist",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Tennis team for students of any grade.",
    meetings: [
    {}, // Tuesday
    {}  // Friday
    ]
  },
  "Cross Country": {
    id: "sports",
    name: "Cross Country",
    supervisor: "Norris",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Cross country team for students of any grade.",
    meetings: [
    {}, // Tuesday
    {}  // Friday
    ]
  },
  "Golf": {
    id: "sports",
    name: "Golf",
    supervisor: "Chorley",
    room: "Tech Portable 11 (P11)",
    classCode: "sports456",
    description: "The Girls and Boys Golf Teams are made up of eight student-athletes who represent our school in an 18-hole fall tournament. Participants develop their skills, sportsmanship, and course management while competing against golfers from across the district. The team provides a rewarding opportunity to challenge oneself and proudly represent our school.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Girls Jr. Volleyball": {
    id: "sports",
    name: "Girls Jr. Volleyball",
    supervisor: "MacGregor/Pinkney",
    room: "Gymnasium", // idk yet
    classCode: "N/A",
    description: "You must tryout and those successful compete for Westside in D4 and beyond!",
    meetings: [
    { day: 2, time: "3:00 PM" },
    { day: 3, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Girls Sr. Volleyball": {
    id: "sports",
    name: "Girls Sr. Volleyball",
    supervisor: "MacGregor/Pinkney",
    room: "Gymnasium", // idk yet
    classCode: "N/A",
    description: "You must tryout and those successful compete for Westside in D4 and beyond!",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 3, time: "3:00 PM" }, // Wednesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Girls Ice Hockey": {
    id: "sports",
    name: "Girls Ice Hockey",
    supervisor: "McKloskey/Burford",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Ice hockey team for girls of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Boys Jr. Basketball": {
    id: "sports",
    name: "Boys Jr.Basketball",
    supervisor: "Mikulik",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Basketball team for grade 9 and 10 boys.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Boys Sr. Basketball": {
    id: "sports",
    name: "Boys Sr. Basketball",
    supervisor: "Hamilton",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Basketball team for grade 11 and 12 boys.",
    meetings: [
    { day: 1, time: "8:00 AM" },
    { day: 1, time: "3:00 PM" }, // Tuesday
    { day: 2, time: "8:00 AM" },
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 3, time: "8:00 AM" },
    { day: 3, time: "3:00 PM" }, // Tuesday
    { day: 4, time: "8:00 AM" },
    { day: 4, time: "3:00 PM" }, // Tuesday
    ]
  },
  "Badminton": {
    id: "sports",
    name: "Badminton",
    supervisor: "N/A",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Badminton team for students of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Varsity Girls Soccer": {
    id: "sports",
    name: "Varsity Girls Soccer",
    supervisor: "N/A",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Soccer team for girls of all grades.",
    meetings: [
    {}, // Tuesday
    {}  // Friday
    ]
  },
  "Varsity Girls Field Lacrosse": {
    id: "sports",
    name: "Varsity Girls Field Lacrosse",
    supervisor: "N/A",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Field lacrosse team for girls of all grades.",
    meetings: [
    {}, // Tuesday
    {}  // Friday
    ]
  },
  "Varsity Boys Field Lacrosse": {
    id: "sports",
    name: "Varsity Boys Field Lacrosse",
    supervisor: "N/A",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Field lacrosse team for boys of all grades.",
    meetings: [
    {}, // Tuesday
    {}  // Friday
    ]
  },
  "Ultimate Frisbee": {
    id: "sports",
    name: "Ultimate Frisbee",
    supervisor: "N/A",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Ultimate frisbee team for students of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Track and Field": {
    id: "sports",
    name: "Track and Field",
    supervisor: "N/A",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Track and field team for students of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Squash": {
    id: "sports",
    name: "Squash",
    supervisor: "Pinkney",
    room: "TBD", // idk yet
    classCode: "N/A",
    description: "Learn and play the game of squash using local community courts.",
    meetings: [
    {}, // Tuesday
    {}  // Friday
    ]
  },
  "E-Sports": {
    id: "sports",
    name: "E-Sports",
    supervisor: "Gunn, Pinizzotto, Mackintosh",
    room: "325",
    classCode: "N/A",
    description: "Ready to compete? Westside's Esports Program is entering its fourth year, and we're continuing to build on an incredible history of success! We have teams competing in Rocket League, Fortnite, Valorant, Marvel Rivals, Super Smash Bros., Overwatch, and even Minecraft. Westside is proud to hold provincial championship titles in Rocket League, Valorant, and Marvel Rivals! Students who join the Esports Program get access to our dedicated Esports Room and high-end gaming PCs. These are separate from, and significantly more powerful than, the computers available through the regular Video Games Club.",
    meetings: [
    { day: 1, time: "11:30 AM" }, // Monday
    { day: 2, time: "11:30 AM" }, // Tuesday
    { day: 3, time: "11:30 AM" }, // Wednesday
    { day: 4, time: "11:30 AM" }, // Thursday
    { day: 5, time: "11:30 AM" }, // Friday
    ]
  },
  "Intramurals": {
    id: "sports",
    name: "Intramurals",
    supervisor: "Hamilton, Lawler",
    room: "Gym", // idk yet
    classCode: "N/A",
    description: "Intramurals is an open gym open to any students who want to play basketball or volleyball at lunch!",
    meetings: [
    { day: 1, time: "11:30 AM" }, // Monday
    { day: 2, time: "11:30 AM" }, // Tuesday
    { day: 3, time: "11:30 AM" }, // Wednesday
    { day: 4, time: "11:30 AM" }, // Thursday
    { day: 5, time: "11:30 AM" }, // Friday
    ]
  },
  "Fitness Club": {
    id: "sports",
    name: "Fitness Club",
    supervisor: "Hodge",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Fitness club for students of any grade.",
    meetings: [
    { day: 2, time: "11:30 AM" }, // Monday
    { day: 4, time: "11:30 AM" },
    ]
  },
  "Coffee House (Music)": {
    id: "arts",
    name: "Coffee House (Music)",
    supervisor: "Hodge",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Coffee house for students of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Year Book Club": {
    id: "arts",
    name: "Year Book Club",
    supervisor: "Mackintosh",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Love photography or want to be part of capturing the memories that make Westside special? Join us every Tuesday at lunch for Yearbook Club! We plan our weekly coverage and work together to photograph school events, sports, student activities, and all the fun things happening around Westside. No experience is necessary! Students have access to Digital SLR cameras and computers to develop their photography skills and help create our school yearbook.",
    meetings: [
    { day: 2, time: "11:30 AM" }, // Tuesday
    ]
  },
  "Breakfast Club": {
    id: "service",
    name: "Breakfast Club",
    supervisor: "Kleist, Sabatine, Adam",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare and serve breakfast.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Cookie Club": {
    id: "arts",
    name: "Cookie Club",
    supervisor: "Gunn",
    room: "325",
    classCode: "sports456",
    description: "A new student cooks homemade cookies every Friday. On your week bring cookies, when it's not your week try out other students cookies!",
    meetings: [
    { day: 5, time: "11:30 AM" }  // Friday
    ]
  },
  "Learning Commons Club": {
    id: "academic",
    name: "Learning Commons Club",
    supervisor: "Llyod",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "DND": {
    id: "hobby",
    name: "DND",
    supervisor: "Gunn",
    room: "325", // idk yet
    classCode: "N/A",
    description: "Swords, Shields and Dragons. Community story telling in a fantasy world! Players assume the role of heroes and the dice decide their journey!",
    meetings: [
    { day: 4, time: "11:30 AM" }, // Thursday
    { day: 5, time: "11:30 AM" }  // Friday
    ]
  },
  "Magic the Gathering Club": {
    id: "hobby",
    name: "Magic the Gathering Club",
    supervisor: "Gunn",
    room: "325", // idk yet
    classCode: "N/A",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 4, time: "11:30 AM" }, // Thursday
    { day: 5, time: "11:30 AM" }  // Friday
    ]
  },
  "GSA": {
    id: "service",
    name: "GSA",
    supervisor: "N/A",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Link Crew": {
    id: "service",
    name: "Link Crew",
    supervisor: "Power, Lloyd, Will, Clement",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Student Union": {
    id: "service",
    name: "Student Union",
    supervisor: "Marchildon, Lloyd",
    room: "General: Theatre | Executive: Fishbowl", // idk yet
    classCode: "sports456",
    description: "Student body voice as well as planning and running events/spirit days for students",
    meetings: [
    { day: 3, time: "11:30 AM" }, // Wednesday
    ]
  },
  "Video Games Club": {
    id: "hobby",
    name: "Video Games Club",
    supervisor: "Mackintosh, Pinizzotto",
    room: "300 / Green Room", // idk yet
    classCode: "N/A",
    description: "All students are welcome to drop in, play the games we have available, or bring their own consoles and games",
    meetings: [
    { day: 1, time: "11:30 AM" },
    { day: 2, time: "11:30 AM" }, 
    { day: 3, time: "11:30 AM" },
    { day: 2, time: "11:30 AM" },// Tuesday
    { day: 5, time: "11:30 AM" }  // Friday
    ]
  },
  "Art Club": {
    id: "arts",
    name: "Art Club",
    supervisor: "N/A",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Band/Honour Band": {
    id: "arts",
    name: "Band/Honour Band",
    supervisor: "Bibby",
    room: "Music Room",
    classCode: "N/A",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Concert Band": {
    id: "arts",
    name: "Concert Band",
    supervisor: "Bibby",
    room: "Music Room",
    classCode: "N/A",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 4, time: "3:00 PM" }, // Thursday
    ]
  },
  "Jazz Band": {
    id: "arts",
    name: "Jazz Band",
    supervisor: "Bibby",
    room: "Music Room",
    classCode: "N/A",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "11:40 AM" }, // Tuesday
    { day: 4, time: "11:40 AM" }, // Thursday
    ]
  },
  "Drama": {
    id: "arts",
    name: "Drama",
    supervisor: "Cargo-Froome",
    room: "Theatre", // idk yet
    classCode: "sports456",
    description: "Drama Club gives students the opportunity to explore all aspects of theatre, including acting, directing, set design, lighting, and sound. Throughout the year, students work together on productions, compete in a winter drama festival, and host our own spring festival at Westside.",
    meetings: [
    { day: 1, time: "3:00 PM" }, // Tuesday
    { day: 3, time: "7:30 AM" }  // Friday
    ]
  },
  "Chess Club": {
    id: "sports",
    name: "Chess Club",
    supervisor: "Heaslip",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Robotics Club": {
    id: "academic",
    name: "Robotics Club",
    supervisor: "Pinizzotto",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "DECA (Business)": {
    id: "academic",
    name: "DECA (Business)",
    supervisor: "Starrett",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "HOSA": {
    id: "academic",
    name: "HOSA",
    supervisor: "Zooey",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Skills Ontario": {
    id: "academic",
    name: "Skills Ontario",
    supervisor: "Lucko, Macintosh",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
};