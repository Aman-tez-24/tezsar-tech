import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#171714",
        color: "#f3f1eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "30px",
      }}
    >
      <div>
        <p style={{ color: "#c8a96b", fontWeight: 800 }}>TEZSAR TECHNOLOGY</p>

        <h1 style={{ fontSize: "clamp(70px, 12vw, 130px)", margin: "20px 0" }}>
          404
        </h1>

        <h2>Page not found.</h2>

        <p style={{ color: "#aaa69c", margin: "20px 0 30px" }}>
          The page you are looking for doesn't exist or has been moved.
        </p>

        <Link href="/" className="btn-primary">
          Back to Home ↗
        </Link>
      </div>
    </main>
  );
}
