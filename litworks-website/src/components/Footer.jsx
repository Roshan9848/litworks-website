import logo from "../assets/logo-white.png";
import { useState } from "react";



export default function Footer() {
    const [open, setOpen] = useState(false);

  return (
    <footer
      style={{
        background: "#0b0b0b",
        color: "#b3b3b3",
        padding: "120px 100px 60px",
      }}
    >
     <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "120px",
    flexWrap: "wrap",
    gap: "40px",
  }}
>


  {/* LEFT */}
  <div>
    <h3 style={{ color: "#fff", marginBottom: "12px" }}>
      Our Website
    </h3>
    <p style={{ marginBottom: "12px" }}>
      https://litworks.media
    </p>
    <span
  className="footer-link"
  style={{ color: "#fff" }}
>
  VISIT NOW
</span>
  </div>

  {/* RIGHT */}
 <div style={{ textAlign: "right", marginLeft: "auto" }}>

    <h3 style={{ color: "#fff", marginBottom: "12px" }}>
      Book Us
    </h3>
    <p style={{ marginBottom: "12px" }}>
      +91 9866571801
    </p>
   <a
  href="tel:+919110797354"
  className="footer-link"
  style={{
    color: "#fff",
    textDecoration: "none",
  }}
>
  CALL NOW
</a>


  </div>
</div>


      {/* CENTER LOGO TEXT */}
     {/* LOGO + TERMS */}
<div
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px", // 👈 controls spacing between logo & T&C
    marginBottom: "40px",
  }}
>
  <img
    src={logo}
    alt="LitWorks"
    style={{
      height: "48px",
      opacity: 0.95,
    }}
  />

<p
  onClick={() => setOpen(true)}
  className="footer-fade"
  style={{
    color: "#b3b3b3",
    fontSize: "14px",
    cursor: "pointer",
  }}
>
  Terms & Conditions
</p>

</div>



      {/* COPYRIGHT */}
      <p
        style={{
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.6,
        }}
      >
        © {new Date().getFullYear()} LitWorks Media. All rights reserved.
      </p>
      {open && (
  <div
    onClick={() => setOpen(false)}
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.7)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 3000,
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        background: "#000",
        border: "1px solid #333",
        padding: "32px",
        maxWidth: "520px",
        color: "#fff",
      }}
    >
      <h3 style={{ marginBottom: "16px" }}>Terms & Conditions</h3>

      <p style={{ fontSize: "14px", color: "#b3b3b3", lineHeight: "1.6" }}>
        All services provided by LitWorks Media are subject to agreed timelines,
        deliverables, and pricing. Payments once made are non-refundable unless
        stated otherwise. Content usage rights remain with LitWorks Media unless
        transferred in writing.
      </p>

      <button
        onClick={() => setOpen(false)}
        style={{
          marginTop: "24px",
          padding: "10px 20px",
          background: "#fff",
          color: "#000",
          border: "none",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "600",
        }}
      >
        Close
      </button>
    </div>
  </div>
)}

    </footer>
  );
}
