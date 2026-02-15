export default function Sobre() {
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
      position: 'fixed',
      top: 0,
      left: 0,
    }}>
      <div style={{
        maxWidth: '900px',
        textAlign: 'center',
      }}>
        {/* Subtexto */}
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: '#888',
          lineHeight: 1.8,
          maxWidth: '700px',
          margin: '0 auto',
          fontFamily: "Georgia, 'Palatino Linotype', serif",
        }}>
          Atlas é um arquivo pessoal de lugares e tempo. Cada destino carrega histórias, 
          cada mapa guarda memórias. Acredito que viajar não é apenas sobre chegar, 
          mas sobre observar, sentir e documentar os pequenos detalhes que fazem 
          cada lugar único.
        </p>

        {/* Citação Ray Bradbury */}
        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          borderTop: '1px solid #1A1A1A',
          borderBottom: '1px solid #1A1A1A',
        }}>
          <p style={{
            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            color: '#E6C28B',
            fontStyle: 'italic',
            margin: 0,
            lineHeight: 1.6,
            fontFamily: "Georgia, 'Palatino Linotype', serif",
          }}>
            "Veja o mundo. É mais fantástico do que qualquer sonho."
          </p>
          <p style={{
            fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
            color: '#666',
            marginTop: '1rem',
            letterSpacing: '1px',
            fontFamily: "Georgia, 'Palatino Linotype', serif",
          }}>
            — RAY BRADBURY
          </p>
        </div>

        {/* Rodapé */}
        <p style={{
          fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
          color: '#666',
          marginTop: '3rem',
          letterSpacing: '2px',
          fontFamily: "Georgia, 'Palatino Linotype', serif",
        }}>
          — INICIADO EM 2025
        </p>
      </div>
    </main>
  );
}