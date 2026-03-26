export type ExploreParking = {
  slug: string;
  listTitle: string;
  neighborhood: string;
  distanceFromUser: string;
  pricePerHourCop: number;
  spotsAvailable: number;
  isFull: boolean;
  mapPinPrice: string;
  mapPinVariant: "primary" | "muted";
  lat: number;
  lng: number;
};
