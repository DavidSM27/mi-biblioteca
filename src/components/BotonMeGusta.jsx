"use client";

import { useState } from "react";

export default function BotonMeGusta() {
  const [meGusta, setMeGusta] = useState(false);

  return (
    <button
      onClick={() => setMeGusta(meGusta + 1)}
      className="cursor-pointer rounded-lg bg-pink-600 px-4 py-2 text-white hover:bg-pink-700 focus-visible:ring-2 focus-visible:ring-pink-400"
    >
      Me gusta ({meGusta})
    </button>
  );
}
