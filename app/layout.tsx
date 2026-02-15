import Header from "./components/Header";
import "./globals.css";

export const metadata = {
  title: "ATLAS",
  description: "A personal archive of places and time.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body
        style={{
          margin: 0,
          backgroundColor: "#0B0B0B",
          color: "#E6C28B",
          fontFamily: "Georgia, 'Palatino Linotype', 'Book Antiqua', Palatino, serif",
        }}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}