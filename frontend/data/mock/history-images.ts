import { remoteImages } from "@/utils/assets";
import type { HistoryEntry } from "./types";

export function historyImageUrl(key: HistoryEntry["imageKey"]): string {
  switch (key) {
    case "historyActive":
      return remoteImages.historyActive;
    case "history1":
      return remoteImages.history1;
    case "history2":
      return remoteImages.history2;
    case "history3":
      return remoteImages.history3;
    default:
      return remoteImages.history1;
  }
}
