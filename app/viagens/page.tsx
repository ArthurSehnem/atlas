'use client'

import Link from "next/link";

export default function Viagens() {
  const destinos = [
    { 
      nome: "Rio de Janeiro", 
      citacao: "Lá tem samba até de manhã, uma ginga em cada andar",
      slug: "rio-de-janeiro"
    },
  ];

  return (
    <main style={{
      height: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem',
      overflow: 'hidden',
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: 0,
    }}>
      <div style={{ 
        display: "flex", 
        flexDirection: "column", 
        gap: "2rem",
        width: '100%',
        maxWidth: '800px'
      }}>
        {destinos.map((destino) => (
          <Link
            key={destino.slug}
            href={`/viagens/${destino.slug}`}
            style={{
              textDecoration: "none",
              padding: '1.5rem',
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              border: '1px solid #E6C28B20',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1A1A1A';
              e.currentTarget.style.borderColor = '#E6C28B40';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = '#E6C28B20';
            }}
          >
            <h2 style={{
              fontSize: 'clamp(1.5rem, 4vw, 2rem)',
              color: '#E6C28B',
              margin: 0,
              marginBottom: '0.5rem',
              fontFamily: "Georgia, 'Palatino Linotype', serif"
            }}>
              {destino.nome}
            </h2>
            <p style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: '#888',
              margin: 0,
              fontStyle: 'italic',
              fontFamily: "Georgia, 'Palatino Linotype', serif"
            }}>
              "{destino.citacao}"
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}