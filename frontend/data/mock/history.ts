import type { HistoryEntry } from "./types";

export const CURRENT_SESSION: HistoryEntry = {
  id: "active-1",
  imageKey: "historyActive",
  status: "Confirmed",
  statusStyle: "success",
  dateLabel: "",
  title: "Parqueadero Laureles",
  subtitle: "Ends 5:00 PM",
  reference: "#VO-8821",
  endsAtLabel: "Ends 5:00 PM",
};

export const HISTORY_PAST: HistoryEntry[] = [
  {
    id: "h1",
    imageKey: "history1",
    status: "Completed",
    statusStyle: "neutral",
    dateLabel: "Oct 12",
    title: "Envigado Mall",
    subtitle: "2h 15m • $4.50",
    rating: "4.8",
  },
  {
    id: "h2",
    imageKey: "history2",
    status: "Completed",
    statusStyle: "neutral",
    dateLabel: "Oct 08",
    title: "City Plaza Parking",
    subtitle: "4h 00m • $8.00",
    showReview: true,
  },
  {
    id: "h3",
    imageKey: "history3",
    status: "Cancelled",
    statusStyle: "danger",
    dateLabel: "Oct 05",
    title: "Stadium West Lot",
    subtitle: "Refunded • $0.00",
  },
];
