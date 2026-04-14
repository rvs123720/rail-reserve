export const stationSeed = [
  { code: "NDLS", name: "New Delhi", city: "Delhi", region: "North" },
  { code: "AGC", name: "Agra Cantt", city: "Agra", region: "North" },
  { code: "GWL", name: "Gwalior", city: "Gwalior", region: "North" },
  { code: "BPL", name: "Bhopal Jn", city: "Bhopal", region: "Central" },
  { code: "NGP", name: "Nagpur", city: "Nagpur", region: "Central" },
  { code: "HYB", name: "Hyderabad Deccan", city: "Hyderabad", region: "South" },
  { code: "MAS", name: "Chennai Central", city: "Chennai", region: "South" },
  { code: "PUNE", name: "Pune Jn", city: "Pune", region: "West" },
  { code: "KYN", name: "Kalyan Jn", city: "Mumbai Region", region: "West" },
  { code: "CSMT", name: "Mumbai CSMT", city: "Mumbai", region: "West" }
];

export const trainSeed = [
  {
    trainNumber: "12952",
    name: "Rajdhani Southern Link",
    baseFare: 650,
    durationMinutes: 1320,
    route: [
      { stationCode: "NDLS", arrival: null, departure: "06:00", dayOffset: 0, sequence: 1 },
      { stationCode: "AGC", arrival: "08:00", departure: "08:10", dayOffset: 0, sequence: 2 },
      { stationCode: "GWL", arrival: "09:30", departure: "09:40", dayOffset: 0, sequence: 3 },
      { stationCode: "BPL", arrival: "13:20", departure: "13:35", dayOffset: 0, sequence: 4 },
      { stationCode: "NGP", arrival: "18:10", departure: "18:20", dayOffset: 0, sequence: 5 },
      { stationCode: "HYB", arrival: "23:20", departure: "23:35", dayOffset: 0, sequence: 6 },
      { stationCode: "MAS", arrival: "04:00", departure: null, dayOffset: 1, sequence: 7 }
    ],
    classes: [
      { code: "SL", name: "Sleeper", fareMultiplier: 1, totalSeats: 24 },
      { code: "3A", name: "Third AC", fareMultiplier: 1.6, totalSeats: 18 },
      { code: "2A", name: "Second AC", fareMultiplier: 2.1, totalSeats: 12 },
      { code: "1A", name: "First AC", fareMultiplier: 3.2, totalSeats: 6 }
    ]
  },
  {
    trainNumber: "11028",
    name: "Deccan Express Connect",
    baseFare: 520,
    durationMinutes: 720,
    route: [
      { stationCode: "CSMT", arrival: null, departure: "07:00", dayOffset: 0, sequence: 1 },
      { stationCode: "KYN", arrival: "07:45", departure: "07:50", dayOffset: 0, sequence: 2 },
      { stationCode: "PUNE", arrival: "10:50", departure: "11:00", dayOffset: 0, sequence: 3 },
      { stationCode: "BPL", arrival: "18:50", departure: "19:00", dayOffset: 0, sequence: 4 },
      { stationCode: "NDLS", arrival: "03:00", departure: null, dayOffset: 1, sequence: 5 }
    ],
    classes: [
      { code: "SL", name: "Sleeper", fareMultiplier: 1, totalSeats: 20 },
      { code: "3A", name: "Third AC", fareMultiplier: 1.5, totalSeats: 16 },
      { code: "2A", name: "Second AC", fareMultiplier: 2.1, totalSeats: 10 },
      { code: "1A", name: "First AC", fareMultiplier: 3.1, totalSeats: 4 }
    ]
  },
  {
    trainNumber: "12724",
    name: "Dakshin Corridor Express",
    baseFare: 480,
    durationMinutes: 900,
    route: [
      { stationCode: "HYB", arrival: null, departure: "05:30", dayOffset: 0, sequence: 1 },
      { stationCode: "NGP", arrival: "10:40", departure: "10:55", dayOffset: 0, sequence: 2 },
      { stationCode: "BPL", arrival: "15:20", departure: "15:35", dayOffset: 0, sequence: 3 },
      { stationCode: "AGC", arrival: "20:50", departure: "21:00", dayOffset: 0, sequence: 4 },
      { stationCode: "NDLS", arrival: "23:50", departure: null, dayOffset: 0, sequence: 5 }
    ],
    classes: [
      { code: "SL", name: "Sleeper", fareMultiplier: 1, totalSeats: 18 },
      { code: "3A", name: "Third AC", fareMultiplier: 1.4, totalSeats: 14 },
      { code: "2A", name: "Second AC", fareMultiplier: 2, totalSeats: 8 },
      { code: "1A", name: "First AC", fareMultiplier: 3, totalSeats: 4 }
    ]
  }
];
