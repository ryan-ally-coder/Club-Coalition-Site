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
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 4, time: "3:00 PM" }  // Friday
    ]
  },
  "Varsity Girls Field Hockey": {
    id: "sports",
    name: "Varsity Girls Field Hockey",
    supervisor: "Hamilton",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Field hockey team for girls of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Varsity Boys Soccer": {
    id: "sports",
    name: "Varsity Boys Soccer",
    supervisor: "Landriault, Garvey, Consultant: Carr",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Soccer team for boys of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Volleyball team for grade 9 and 10 girls.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Girls Sr. Volleyball": {
    id: "sports",
    name: "Girls Sr. Volleyball",
    supervisor: "MacGregor/Pinkney",
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Volleyball team for grade 11 and 12 girls.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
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
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    room: "Gym", // idk yet
    classCode: "sports456",
    description: "Squash team for students of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "E-Sports": {
    id: "sports",
    name: "E-Sports",
    supervisor: "Gunn, Pinizzotto, Mackintosh",
    room: "325",
    classCode: "N/A",
    description: "E-Sports team for students of any grade.",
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
    classCode: "sports456",
    description: "Intramurals for students of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
  "Eco-team": {
    id: "service",
    name: "Eco-team",
    supervisor: "N/A",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Eco-team for students of any grade.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
  "Year Book Club": {
    id: "arts",
    name: "Year Book Club",
    supervisor: "N/A",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help create the yearbook by taking pictures.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    description: "swords, shields and dragons. Community story telling in a fantasy world! Players assume the role of heroes and the dice decide their journey!",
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
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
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
  "Diversity Club": {
    id: "service",
    name: "Diversity Club",
    supervisor: "N/A",
    room: "N/A", // idk yet
    classCode: "sports456",
    description: "Students help prepare cookies.",
    meetings: [
    { day: 2, time: "3:00 PM" }, // Tuesday
    { day: 5, time: "7:40 PM" }  // Friday
    ]
  },
};