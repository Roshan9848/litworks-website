const services = [
  "Instant Reels & Short-Form Content",
  "Professional Video Editing",
  "Social Media Marketing",
  "Branding & Visual Identity",
  "Food & Venue Promotions",
  "Ads & Lead Generation",
];

export default function Services() {
  return (
    <section className="section"

      id="services"
      style={{
        padding: "140px 80px",
        background: "#000",
        color: "#fff",
      }}
    >
      <h2 style={{ fontSize: "48px", fontWeight: "700" }}>
        Our Services
      </h2>

      <p
        style={{
          marginTop: "18px",
          color: "#b3b3b3",
          maxWidth: "600px",
        }}
      >
        Built to help brands stand out, engage audiences,
        and drive measurable growth.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "32px",
          marginTop: "70px",
        }}
      >
        {services.map((service, i) => (
          <div
            key={i}
            style={{
              padding: "36px",
              border: "1px solid #1a1a1a",
              fontSize: "18px",
              fontWeight: "500",
              alignItems: "flex-start",

            }}
          >

            <h3 style={{ fontSize: "20px", fontWeight: "600" }}>
  {service}
</h3>

          </div>
        ))}
      </div>
    </section>
  );
}
