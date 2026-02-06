import { useEffect, useState } from "react";

import hero1 from "../assets/hero/hero1.jpg";
import hero2 from "../assets/hero/hero2.jpg";
import hero3 from "../assets/hero/hero3.jpg";

import BookModal from "../components/BookModal";

export default function Home() {
  const images = [hero1, hero2, hero3];
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);

  // Change image every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        padding: "180px 80px 120px",
        gap: "60px",
      }}
    >
      {/* LEFT CONTENT */}
      <div style={{ flex: 1, maxWidth: "600px" }}>
        <h1
          style={{
            fontSize: "64px",
            fontWeight: "800",
            lineHeight: "1.1",
          }}
        >
          Content That Builds
          <span
            style={{
              display: "block",
              marginTop: "30px", // spacing for Brands
            }}
          >
            Brands
          </span>
        </h1>

        <p
          style={{
            color: "#b3b3b3",
            marginTop: "20px",
            maxWidth: "520px",
          }}
        >
          High-impact reels, content, and marketing for fast-growing brands.
        </p>

        <button
          onClick={() => setOpen(true)}
          style={{
            marginTop: "40px",
            padding: "12px 28px",
            background: "#fff",
            color: "#000",
            border: "none",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Book Your Slot
        </button>
      </div>

      {/* RIGHT IMAGE */}
     {/* RIGHT IMAGE */}
<div
  style={{
    flex: 1,
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
  }}
>
  <img
    src={images[current]}
    alt="LitWorks Hero"
    style={{
      maxHeight: "78vh",        // ✅ controls size safely
      width: "auto",            // ✅ keeps original width
      objectFit: "auto",     // ✅ no crop
      transition: "opacity 0.8s ease-in-out",
    }}
  />
</div>




      {/* MODAL */}
      {open && <BookModal onClose={() => setOpen(false)} />}
    </section>
  );
}
