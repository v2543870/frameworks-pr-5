// Універсальна обгортка. Вміст між тегами <KimSectionBox>...</KimSectionBox>
// потрапляє в зарезервований пропс children.
export default function KimSectionBox({
  boxTitle,
  accentColor = '#2563eb', // колір лівої рамки за замовчуванням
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
      {/* Якщо видалити {children}, рамка й заголовок залишаться, а всі
          вкладені картки зникнуть з екрана. */}
      {children}
    </section>
  );
}
