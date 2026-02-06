export default function Book() {
  return (
    <section
      id="book"
      className="section"
      style={{
        background: "#000",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          border: "1px solid #333",
          padding: "48px",
          maxWidth: "520px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <h3 style={{ fontSize: "24px", marginBottom: "8px" }}>
          Book Your Slot
        </h3>

        <p
          style={{
            color: "#b3b3b3",
            fontSize: "14px",
            marginBottom: "32px",
          }}
        >
          Fastest content delivery starts here
        </p>

        <button
          style={{
            padding: "12px 28px",
            background: "#000",
            color: "#fff",
            border: "1px solid #fff",
            cursor: "pointer",
            letterSpacing: "1px",
          }}
        >
          OPEN FORM
        </button>
      </div>
    </section>
  );
}
