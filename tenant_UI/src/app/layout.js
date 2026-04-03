import "../styles/index.css";
import ThreeBackground from "./components/ThreeBackground";

export const metadata = {
  title: "Tenant Portal",
  description: "Tenant UI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="relative bg-transparent">
        <ThreeBackground />
        <div className="relative z-10 min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
