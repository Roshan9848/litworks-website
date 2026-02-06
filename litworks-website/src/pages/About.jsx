export default function About() {
  return (
    <section className="section"

      id="about"
      style={{
        padding: "160px 80px",
        background: "#000",
        color: "#fff",
      }}
    >
      <h2 style={{ fontSize: "48px", fontWeight: "700" }}>
        About LitWorks
      </h2>

      <p
        style={{
          marginTop: "28px",
          maxWidth: "760px",
          fontSize: "20px",
          color: "#b3b3b3",
          lineHeight: "1.8",
        }}
      >
        LitWorks Media is a creative media agency focused on building
        powerful brand presence through high-impact visuals and
        result-driven digital marketing.
      </p>

      <p
        style={{
          marginTop: "24px",
          maxWidth: "760px",
          fontSize: "20px",
          color: "#b3b3b3",
          lineHeight: "1.8",
        }}
      >
        From instant reels and video editing to branding, food promotions,
        and ad campaigns — we help brands turn attention into growth.
      </p>
    </section>
  );
}
