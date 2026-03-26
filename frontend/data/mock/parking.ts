import type { ParkingSlug, ParkingSpot } from "./types";

export const PARKING_SPOTS: Record<ParkingSlug, ParkingSpot> = {
  provenza: {
    slug: "provenza",
    title: "Parqueadero Provenza",
    listTitle: "Parqueadero Provenza",
    addressLine1: "Cra 43A #6 Sur, Medellín",
    meetingPointNote: "Edificio Voom - Lobby principal",
    neighborhood: "Poblado",
    distanceFromUser: "0.2km · Poblado",
    pricePerHourCop: 8000,
    spotsAvailable: 3,
    isFull: false,
    mapPinPrice: "$8K",
    mapPinVariant: "primary",
    mapPosition: { top: "40%", left: "30%" },
    lat: 6.20956,
    lng: -75.56739,
    heroAlt: "Edificio de parqueadero urbano moderno en Medellín",
    description:
      "Ubicado en el corazón de Provenza, este parqueadero ofrece máxima seguridad 24/7. Contamos con estaciones de carga para vehículos eléctricos y acceso automatizado por placa.",
    distanceKm: 0.8,
    confirmationVenueLine: "Provenza",
  },
  laureles: {
    slug: "laureles",
    title: "Central Laureles",
    listTitle: "Central Laureles",
    addressLine1: "Cra 70 #Circular 3, Medellín",
    meetingPointNote: "Entrada vehicular principal",
    neighborhood: "Laureles",
    distanceFromUser: "1.5km · Laureles",
    pricePerHourCop: 6500,
    spotsAvailable: 0,
    isFull: true,
    mapPinPrice: "$6.5K",
    mapPinVariant: "muted",
    mapPosition: { top: "45%", left: "60%" },
    lat: 6.25025,
    lng: -75.59042,
    heroAlt: "Parqueadero cubierto en zona Laureles",
    description: "Plaza cubierta con vigilancia y acceso por torniquete. Ideal para estadías medias en Laureles.",
    distanceKm: 1.5,
    confirmationVenueLine: "Laureles",
  },
};

export const PARKING_SLUGS = Object.keys(PARKING_SPOTS) as ParkingSlug[];

export function getParkingBySlug(slug: string): ParkingSpot | undefined {
  return PARKING_SPOTS[slug as ParkingSlug];
}

export function listParkingForExplore(): ParkingSpot[] {
  return Object.values(PARKING_SPOTS);
}
