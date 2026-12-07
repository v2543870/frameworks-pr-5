export default function KimSectionBox({
  boxTitle,
  accentColor = '#2563eb', 
  studentInfo,
  children,
}) {
  return (
    <section
      style={{
        position: 'relative',
        borderLeft: `6px solid ${accentColor}`,
        background: '#f8fafc',
        borderRadius: 8,
        padding: '16px 20px',
        margin: '16px 0',
      }}
    >
      <small
        style={{ position: 'absolute', top: 8, right: 12, color: '#64748b', fontSize: 11 }}
      >
        {studentInfo}
      </small>
      <h2 style={{ marginTop: 0 }}>{boxTitle}</h2>
      {children}
    </section>
  );
}
