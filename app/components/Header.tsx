'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header
      style={{
        display: "flex",
        justifyContent: isHome ? "flex-end" : "space-between",
        alignItems: "center",
        padding: "28px 80px",
        borderBottom: "1px solid #1A1A1A",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: "#0B0B0B",
      }}
    >
      {/* Logo/Home Link - só aparece se NÃO for home */}
      {!isHome && (
        <Link 
          href="/" 
          style={{ 
            textDecoration: "none",
            color: "#E6C28B",
            fontSize: "20px",
            fontWeight: 400,
            cursor: "pointer",
            fontFamily: "Georgia, 'Palatino Linotype', serif",
          }}
        >
          Atlas
        </Link>
      )}

      {/* Navegação */}
      <nav
        style={{
          display: "flex",
          gap: "48px",
          fontSize: "16px",
          letterSpacing: "1px",
          fontFamily: "Georgia, 'Palatino Linotype', serif",
        }}
      >
        <Link
          href="/viagens"
          style={{
            textDecoration: "none",
            color: "#E6C28B",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = "0.6"}
          onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
        >
          Viagens
        </Link>

        <Link
          href="/sobre"
          style={{
            textDecoration: "none",
            color: "#E6C28B",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = "0.6"}
          onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
        >
          Sobre
        </Link>
      </nav>
    </header>
  );
}