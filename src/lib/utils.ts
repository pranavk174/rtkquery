import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface folder {
  name: string;
  type: string;
  items: folder[] | null;
  id: string;
  source: string | null;
}
export const findSources = (
  source: string,
  folders: folder[],
  payload: folder,
) => {
  if (!source) return folders;

  if (source === "root") {
    return [...folders, payload];
  }

  const updated: folder[] = folders.map((d) => {
    if (d.id === source) {
      return {
        ...d,
        items: !d.items ? [payload] : [...d.items, payload],
      };
    } else if (d.items) {
      return {
        ...d,
        items: [...d.items, payload],
      };
    }
    return d;
  });
  return updated;
};
