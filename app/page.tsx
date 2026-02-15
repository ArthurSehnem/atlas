export default function Home() {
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
      <h1 style={{
        fontSize: 'clamp(4rem, 15vw, 18.75rem)',
        fontWeight: 400,
        fontStyle: 'italic',
        fontFamily: "Georgia, 'Palatino Linotype', serif",
        margin: 0,
        lineHeight: 1,
        textAlign: 'center'
      }}>
        Atlas.
      </h1>
      
      <p style={{
        maxWidth: '500px',
        color: '#888',
        fontSize: 'clamp(1rem, 2vw, 1.25rem)',
        marginTop: '1.5rem',
        lineHeight: 1.6,
        textAlign: 'center',
        fontFamily: "Georgia, 'Palatino Linotype', serif",
      }}>
        "Livro de mapas que inclui, às vezes, acontecimentos e cifras referentes a lugares."
      </p>
    </main>
  );
}