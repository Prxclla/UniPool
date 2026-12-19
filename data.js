// data.js  (fake data, x/y are made-up map coordinates in km)

const campuses = [
  { id: "anggrek",    name: "Anggrek",     x: 0,  y: 0 },
  { id: "alamsutera", name: "Alam Sutera", x: 12, y: -6 },
  { id: "bekasi",     name: "Bekasi",      x: 25, y: 4 }
];

const areas = [
  { id: "kemanggisan", name: "Kemanggisan", x: 2,  y: 1 },
  { id: "slipi",       name: "Slipi",       x: 4,  y: 3 },
  { id: "tangerang",   name: "Tangerang",   x: 9,  y: -4 }
];

const drivers = [
  { id: 1, name: "Budi", photo: "", rating: 4.8, x: 3,  y: 2,  campusId: "anggrek",
    departTime: "07:00", seatsLeft: 2, vehicle: "car",
    carType: "Toyota Avanza", carColor: "Silver", plate: "B 1234 XYZ" },

  { id: 2, name: "Sari", photo: "", rating: 4.5, x: 5,  y: 4,  campusId: "anggrek",
    departTime: "07:15", seatsLeft: 1, vehicle: "motorbike",
    carType: "Honda Vario", carColor: "Black", plate: "B 5678 ABC" },

  { id: 3, name: "Dewi", photo: "", rating: 4.6, x: 6,  y: 2,  campusId: "anggrek",
    departTime: "07:30", seatsLeft: 2, vehicle: "car",
    carType: "Honda Jazz", carColor: "Red", plate: "B 3456 GHI" },

  { id: 4, name: "Rudi", photo: "", rating: 4.2, x: 10, y: -3, campusId: "alamsutera",
    departTime: "07:30", seatsLeft: 3, vehicle: "car",
    carType: "Honda Brio", carColor: "White", plate: "B 9012 DEF" },

  { id: 5, name: "Lina", photo: "", rating: 4.9, x: 8,  y: -2, campusId: "alamsutera",
    departTime: "08:00", seatsLeft: 2, vehicle: "car",
    carType: "Suzuki Ertiga", carColor: "Blue", plate: "B 7788 JKL" },

  { id: 6, name: "Andi", photo: "", rating: 4.7, x: 20, y: 3,  campusId: "bekasi",
    departTime: "07:00", seatsLeft: 3, vehicle: "car",
    carType: "Daihatsu Xenia", carColor: "Grey", plate: "B 2468 MNO" },

  { id: 7, name: "Tono", photo: "", rating: 4.3, x: 22, y: 6,  campusId: "bekasi",
    departTime: "07:45", seatsLeft: 1, vehicle: "motorbike",
    carType: "Yamaha NMAX", carColor: "Green", plate: "B 1357 PQR" }
];