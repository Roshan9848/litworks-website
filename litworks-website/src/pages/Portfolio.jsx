export default function Portfolio() {
  const projects = [
    {
      image: "/logo1.png",
      link: "https://instagram.com/p/DTUlaIYCUX5/",
    },
    {
      image: "/logo2.png",
      link: "https://instagram.com/reel/DUEBsLVk2Rf/",
    },
    {
      
       image: "/logo3.png",
       link: "https://instagram.com/p/DTLK9VkiYE3/"

    },
  ];

  return (
    <section
      style={{
        background: "#000",
        color: "#fff",
        minHeight: "100vh",
        padding: "160px 80px",
      }}
    >
      <h1 style={{ fontSize: "48px", marginBottom: "60px" }}>
        Projects
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
        }}
      >
       
        {projects.map((item, index) => (
  <a
    key={index}
    href={item.link}
    target="_blank"
    rel="noreferrer"
    style={{
      background: "#111",
      height: "220px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "transform 0.3s ease",
    }}
  >
    <img
      src={item.image}
      alt="Project"
      style={{
        maxWidth: "120px",
        maxHeight: "120px",
        objectFit: "contain",
      }}
    />
  </a>
))}

      </div>
    </section>
  );
}
