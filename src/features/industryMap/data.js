import { Factory, Wrench, Building2, ShoppingBag } from "lucide-react";

export const CATEGORY_COLORS = {
  "Pabrik/Manufaktur": "#FFD700",
  "Bengkel & Servis": "#FF8C00",
  "Kantor & Jasa": "#00C853",
  "UMKM & Ritel": "#9C27B0",
};

export const CATEGORY_ICON = {
  "Kantor & Jasa": Building2,
  "Pabrik/Manufaktur": Factory,
  "Bengkel & Servis": Wrench,
  "UMKM & Ritel": ShoppingBag,
};

export const PLACES = [
  {
    id: 1,
    name: "Google Indonesia",
    to: "https://careers.google.com/",
    category: "Kantor & Jasa",
    lat: -6.2,
    lng: 106.816,
    jobs: [
      { title: "Frontend Developer", type: "Magang", place: "Remote" },
      { title: "Backend Developer", type: "Full Time", place: "Remote" },
    ],
  },
  {
    id: 2,
    name: "Tokopedia",
    to: "https://www.tokopedia.com/careers",
    category: "Kantor & Jasa",
    lat: -6.195,
    lng: 106.825,
    jobs: [
      { title: "Software Engineer", type: "Full Time", place: "Kantor" },
      { title: "Data Analyst", type: "Magang", place: "Kantor" },
    ],
  },
  {
    id: 3,
    name: "Denso Indonesia",
    to: "https://www.denso.com/id/en/careers/",
    category: "Bengkel & Servis",
    lat: -6.205,
    lng: 106.815,
    jobs: [
      { title: "Technician", type: "Full Time", place: "Workshop" },
      { title: "IT Staff", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 4,
    name: "Shopee Indonesia",
    to: "https://careers.shopee.co.id/",
    category: "Kantor & Jasa",
    lat: -6.198,
    lng: 106.812,
    jobs: [
      { title: "Frontend Developer", type: "Full Time", place: "Kantor" },
      { title: "UI/UX Designer", type: "Magang", place: "Kantor" },
    ],
  },
  {
    id: 5,
    name: "Traveloka",
    to: "https://careers.traveloka.com/",
    category: "Kantor & Jasa",
    lat: -6.208,
    lng: 106.808,
    jobs: [
      { title: "Mobile Developer", type: "Full Time", place: "Kantor" },
      { title: "QA Engineer", type: "Full Time", place: "Remote" },
    ],
  },
  {
    id: 6,
    name: "Bukalapak",
    to: "https://careers.bukalapak.com/",
    category: "Kantor & Jasa",
    lat: -6.19,
    lng: 106.83,
    jobs: [
      { title: "Software Engineer", type: "Full Time", place: "Remote" },
      { title: "DevOps Engineer", type: "Full Time", place: "Remote" },
    ],
  },
  {
    id: 7,
    name: "Telkom Indonesia",
    to: "https://careers.telkom.co.id/",
    category: "Kantor & Jasa",
    lat: -6.212,
    lng: 106.822,
    jobs: [
      { title: "Network Engineer", type: "Full Time", place: "Kantor" },
      { title: "IT Support", type: "Magang", place: "Kantor" },
    ],
  },
  {
    id: 8,
    name: "Indofood",
    to: "https://www.indofood.com/career",
    category: "Pabrik/Manufaktur",
    lat: -6.203,
    lng: 106.81,
    jobs: [
      { title: "IT Staff", type: "Full Time", place: "Pabrik" },
      { title: "Data Analyst", type: "Magang", place: "Kantor" },
    ],
  },
  {
    id: 9,
    name: "Unilever Indonesia",
    to: "https://careers.unilever.com/indonesia",
    category: "Pabrik/Manufaktur",
    lat: -6.193,
    lng: 106.818,
    jobs: [
      { title: "Management Trainee", type: "Full Time", place: "Kantor" },
      { title: "Data Engineer", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 10,
    name: "Astra International",
    to: "https://career.astra.co.id/",
    category: "Pabrik/Manufaktur",
    lat: -6.185,
    lng: 106.82,
    jobs: [
      { title: "Automation Engineer", type: "Full Time", place: "Pabrik" },
      { title: "IT Developer", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 11,
    name: "Gramedia",
    to: "https://career.kompasgramedia.com/",
    category: "UMKM & Ritel",
    lat: -6.21,
    lng: 106.815,
    jobs: [
      { title: "IT Support", type: "Full Time", place: "Toko" },
      { title: "Web Developer", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 12,
    name: "Astra Otoparts",
    to: "https://www.astra-otoparts.com/career",
    category: "Bengkel & Servis",
    lat: -6.21,
    lng: 106.82,
    jobs: [
      { title: "Maintenance Technician", type: "Full Time", place: "Bengkel" },
      { title: "IT Infrastructure", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 13,
    name: "Mayora Indah",
    to: "https://www.mayoraindah.co.id/career",
    category: "Pabrik/Manufaktur",
    lat: -6.21,
    lng: 106.83,
    jobs: [
      { title: "Production IT Support", type: "Full Time", place: "Pabrik" },
      { title: "Data Analyst", type: "Magang", place: "Kantor" },
    ],
  },
  {
    id: 14,
    name: "Nestlé Indonesia",
    to: "https://www.nestle.co.id/jobs",
    category: "Pabrik/Manufaktur",
    lat: -6.215,
    lng: 106.835,
    jobs: [
      { title: "Automation Engineer", type: "Full Time", place: "Pabrik" },
      { title: "IT Specialist", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 15,
    name: "Danone Indonesia",
    to: "https://careers.danone.com/id/en",
    category: "Pabrik/Manufaktur",
    lat: -6.19,
    lng: 106.84,
    jobs: [
      { title: "IoT Engineer", type: "Full Time", place: "Pabrik" },
      { title: "Supply Chain Analyst", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 16,
    name: "Yamaha Motor Indonesia",
    to: "https://www.yamaha-motor.co.id/career/",
    category: "Pabrik/Manufaktur",
    lat: -6.22,
    lng: 106.82,
    jobs: [
      { title: "Automation Engineer", type: "Full Time", place: "Pabrik" },
      { title: "IT Support", type: "Magang", place: "Pabrik" },
    ],
  },
  {
    id: 17,
    name: "Honda Prospect Motor",
    to: "https://www.honda-indonesia.com/careers",
    category: "Pabrik/Manufaktur",
    lat: -6.225,
    lng: 106.825,
    jobs: [
      { title: "Robotics Engineer", type: "Full Time", place: "Pabrik" },
      { title: "System Analyst", type: "Full Time", place: "Kantor" },
    ],
  },

  {
    id: 18,
    name: "Gojek",
    to: "https://www.gojek.io/careers",
    category: "Kantor & Jasa",
    lat: -6.205,
    lng: 106.82,
    jobs: [
      { title: "Backend Engineer", type: "Full Time", place: "Remote" },
      { title: "Product Designer", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 19,
    name: "Bosch Indonesia",
    to: "https://www.bosch.co.id/careers/",
    category: "Bengkel & Servis",
    lat: -6.195,
    lng: 106.805,
    jobs: [
      { title: "Service Engineer", type: "Full Time", place: "Lapangan" },
      { title: "Technical Support", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 20,
    name: "Auto2000",
    to: "https://auto2000.co.id/career",
    category: "Bengkel & Servis",
    lat: -6.2,
    lng: 106.81,
    jobs: [
      { title: "Teknisi Otomotif", type: "Full Time", place: "Bengkel" },
      { title: "IT Support", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 21,
    name: "Microsoft",
    to: "https://careers.microsoft.com/",
    category: "Kantor & Jasa",
    lat: -6.201,
    lng: 106.823,
    jobs: [
      { title: "Software Engineer", type: "Full Time", place: "Remote" },
      { title: "Product Manager", type: "Full Time", place: "Kantor" },
    ],
  },

  {
    id: 22,
    name: "Alfamart",
    to: "https://alfamart.co.id/karir",
    category: "UMKM & Ritel",
    lat: -6.198,
    lng: 106.8,
    jobs: [
      { title: "Store IT Support", type: "Full Time", place: "Toko" },
      { title: "Admin Digital", type: "Part Time", place: "Remote" },
    ],
  },
  {
    id: 23,
    name: "Indomaret",
    to: "https://career.indomaretgroup.com/",
    category: "UMKM & Ritel",
    lat: -6.202,
    lng: 106.805,
    jobs: [
      { title: "IT Support", type: "Full Time", place: "Toko" },
      { title: "System Admin", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 24,
    name: "Ace Hardware Indonesia",
    to: "https://www.acehardware.co.id/career",
    category: "UMKM & Ritel",
    lat: -6.206,
    lng: 106.81,
    jobs: [
      { title: "Retail System Staff", type: "Full Time", place: "Toko" },
      { title: "Data Analyst", type: "Full Time", place: "Kantor" },
    ],
  },
  {
    id: 25,
    name: "IBM",
    to: "https://www.ibm.com/careers",
    category: "Kantor & Jasa",
    lat: -6.207,
    lng: 106.813,
    jobs: [
      { title: "Cloud Engineer", type: "Full Time", place: "Remote" },
      { title: "AI Engineer", type: "Full Time", place: "Remote" },
    ],
  },
];

export const RADIUS_OPTIONS = ["1 km", "3 km", "5 km", "10 km", "20 km"];
export const USER_POS = [-6.202, 106.816];

const toRad = (x) => (x * Math.PI) / 180;
export const haversine = ([lat1, lng1], [lat2, lng2]) => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1),
    dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};
