export type ParkingSlug = "provenza" | "laureles";

export type ParkingSpot = {
  slug: ParkingSlug;
  /** Título en cabeceras */
  title: string;
  /** Nombre corto para tarjetas */
  listTitle: string;
  addressLine1: string;
  meetingPointNote: string;
  neighborhood: string;
  distanceFromUser: string;
  pricePerHourCop: number;
  spotsAvailable: number;
  isFull: boolean;
  /** Etiqueta en el mapa explore */
  mapPinPrice: string;
  mapPinVariant: "primary" | "muted";
  /** Posición en mapa estático (porcentajes); con Google Maps se usan lat/lng */
  mapPosition: { top: string; left: string };
  /** Coordenadas WGS84 (Medellín y alrededores) */
  lat: number;
  lng: number;
  heroAlt: string;
  description: string;
  distanceKm: number;
  /** Subtítulo en confirmación */
  confirmationVenueLine: string;
};

export type HistoryEntry = {
  id: string;
  imageKey: "history1" | "history2" | "history3" | "historyActive";
  status: "Confirmed" | "Completed" | "Cancelled";
  statusStyle: "success" | "neutral" | "danger";
  dateLabel: string;
  title: string;
  subtitle: string;
  reference?: string;
  endsAtLabel?: string;
  rating?: string;
  showReview?: boolean;
};
