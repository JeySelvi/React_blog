export default function Card({ title, content }) {
  return (
    <div style={{ backgroundColor: 'white', padding: '20px', margin: '15px 0', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginTop: 0, color: '#2c3e50' }}>{title}</h3>
      <p style={{ color: '#555', lineHeight: '1.5' }}>{content}</p>
    </div>
  );
}