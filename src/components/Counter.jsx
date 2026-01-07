import { useState } from "react";
import FootR from "../assets/baby-feet_8315352.png";
import FootL from "../assets/footprint_8720805.png";
import FreedomSquareBG from "../assets/2d-vector-illustration-azadi-tower-Top.jpg";

export default function SpiralFootprints() {
  const [count, setCount] = useState(0);

  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const r0 = 30;
  const gap = 15;
  const stepAngle = Math.PI / 6;

  const footprints = Array.from({ length: count }).map((_, i) => {
    const theta = i * stepAngle;
    const r = r0 + gap * theta;
    const x = cx + r * Math.cos(theta);
    const y = cy + r * Math.sin(theta);
    const isEven = i % 2 === 0;

    return (
      <img
        key={i}
        src={isEven ? FootR : FootL}
        alt="footprint"
        className="absolute w-12 h-12"
        style={{
          left: x,
          top: y,
          transform: `rotate(${Math.random() * 20 - 10}deg)`,
        }}
      />
    );
  });

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* پس‌زمینه شیشه‌ای فقط */}
      <div
        className="absolute w-full h-full"
        style={{
          backgroundImage: `url(${FreedomSquareBG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.8) blur(2px)",
        }}
      />

      {/* ردپاها */}
      {footprints}

      {/* نمایش عدد شمارنده */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 bg-white/70 backdrop-blur-md text-black font-bold text-2xl rounded-full shadow-lg">
        {count}
      </div>

      {/* دکمه‌ها پایین صفحه */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 p-4 rounded-lg shadow-lg">
        <button
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          onClick={() => setCount(c => c + 1)}
        >
          +
        </button>
        <button
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          onClick={() => setCount(c => Math.max(c - 1, 0))}
        >
          -
        </button>
        <button
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
