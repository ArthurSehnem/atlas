export default function RioDeJaneiroPage() {
  return (
    <main style={{
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem',
      paddingTop: 'calc(96px + 2rem)',
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%',
      }}>
        {/* Título do Destino */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 4rem)',
          fontWeight: 400,
          fontStyle: 'italic',
          fontFamily: "Georgia, 'Palatino Linotype', serif",
          color: '#E6C28B',
          margin: 0,
          marginBottom: '1rem',
        }}>
          Rio De Janeiro
        </h1>

        {/* Ano */}
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: '#888',
          margin: 0,
          marginBottom: '2rem',
          letterSpacing: '2px',
          fontFamily: "Georgia, 'Palatino Linotype', serif",
        }}>
          ANO: 2026
        </p>

        {/* Descrição */}
        <div style={{
          padding: '2rem',
          borderTop: '1px solid #1A1A1A',
          borderBottom: '1px solid #1A1A1A',
          marginTop: '2rem',
        }}>
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: '#888',
            lineHeight: 1.8,
            margin: 0,
            fontFamily: "Georgia, 'Palatino Linotype', serif",
          }}>
            Aqui entram fotos, relatos e detalhes da experiência no Rio de Janeiro.
          </p>
        </div>

        {/* Placeholder para galeria de fotos */}
        <div style={{
          marginTop: '3rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
        }}>
          <div style={{
            aspectRatio: '4/3',
            backgroundColor: '#1A1A1A',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666',
            fontSize: '14px',
            fontFamily: "Georgia, 'Palatino Linotype', serif",
          }}>
            Foto 1
          </div>
          <div style={{
            aspectRatio: '4/3',
            backgroundColor: '#1A1A1A',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666',
            fontSize: '14px',
            fontFamily: "Georgia, 'Palatino Linotype', serif",
          }}>
            Foto 2
          </div>
          <div style={{
            aspectRatio: '4/3',
            backgroundColor: '#1A1A1A',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666',
            fontSize: '14px',
            fontFamily: "Georgia, 'Palatino Linotype', serif",
          }}>
            Foto 3
          </div>
        </div>
      </div>
    </main>
  );
}