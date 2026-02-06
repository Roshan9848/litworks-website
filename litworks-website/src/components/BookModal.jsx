export default function BookModal({ onClose }) {
  return (
    <div
      
  onClick={onClose}
  style={{
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.75)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  }}
>

      <div
  onClick={(e) => e.stopPropagation()}
  style={{
    background: "#000",
    border: "1px solid #333",
    padding: "40px",
    width: "90%",
    maxWidth: "420px",
    color: "#fff",
    animation: "modalFade 0.35s ease-out",
    transformOrigin: "center",
  }}
>

        <h3 style={{ marginBottom: "8px" }}>Book Your Slot</h3>
        <p style={{ color: "#b3b3b3", fontSize: "14px", marginBottom: "24px" }}>
          Get instant response on WhatsApp
        </p>

        <button
          onClick={() => {
            window.open(
              "https://wa.me/9866571801?text=Hi%20LitWorks,%20I%20want%20to%20book%20a%20slot",
              "_blank"
            );
          }}
          style={{
            width: "100%",
            padding: "14px",
            background: "#fff",
            color: "#000",
            border: "none",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Continue on WhatsApp
        </button>

        <button
          onClick={onClose}
          style={{
            marginTop: "16px",
            width: "100%",
            padding: "12px",
            background: "transparent",
            color: "#b3b3b3",
            border: "1px solid #333",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
