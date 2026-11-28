import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Explore projects by TezSar Technology.",
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const title = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "140px 6%",
        background: "#f3f1eb",
        color: "#171714",
      }}
    >
      <h1 style={{ fontSize: "48px", fontWeight: 800 }}>{title}</h1>

      <p style={{ marginTop: "20px", color: "#77746c" }}>
        Project details coming soon.
      </p>
    </main>
  );
}
