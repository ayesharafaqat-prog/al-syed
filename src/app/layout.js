import "./globals.css";

export const metadata = {
  title: "Al-Syed Science Academy Kharian | Matric, FSc, ICS & Entry Test Prep",
  description:
    "Premier coaching institute in Kharian for 9th, 10th, FSc Pre-Medical, Pre-Engineering, ICS, and MDCAT/ECAT preparation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
