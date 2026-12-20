import React from "react";

interface folder {
  name: string;
  type: string;
  items: folder[] | null;
  id: string;
  source: string | null;
}

const Practise = () => {
  const findSource = (source: string, folders: folder[], payload: folder) => {
    if (!source) {
      return null;
    }

    if (source === "root") {
      return [...folders, payload];
    }
    const updated: folder[] = folders.map((d) => {
      if (typeof d === "object") {
        if (d.id === source) {
          return {
            ...d,
            items: d.items === null ? [payload] : [...d.items, payload],
          };
        } else if (d.items !== null) {
          return {
            ...d,
            items: findSource(source, d.items, payload),
          };
        }
      }

      return d;
    });
    return updated;
  };

  return <div>Practise</div>;
};

export default Practise;
