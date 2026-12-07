const N = 8; // мій номер у списку групи

export default function KimSubjectCard({
  subjectName,
  lecturer,
  credits,
  currentScore,
  room = 'Дистанційно (Zoom)', // значення за замовчуванням
  topics = [],                // значення за замовчуванням
}) {
  // Нові змінні рахуємо всередині, пропси не змінюємо.
  const totalHours = credits * 30;
  const threshold = 70 + N; // 78
  const isHighRating = currentScore >= threshold;

  return (
    <article
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: 8,
        padding: 12,
        margin: '10px 0',
        background: '#fff',
      }}
    >
      <h3 style={{ margin: '0 0 4px' }}>{subjectName}</h3>
      <p style={{ margin: 0 }}>Викладач: {lecturer}</p>
      <p style={{ margin: 0 }}>Аудиторія: {room}</p>
      <p style={{ margin: 0 }}>
        Кредити ECTS: {credits} ({totalHours} акад. год.)
      </p>
      <p style={{ margin: 0 }}>
        Бал: {currentScore} (поріг: {threshold})
      </p>
      <p style={{ margin: '6px 0' }}>
        {isHighRating ? '✅ Підвищений рейтинг' : '⚠️ Потрібно добрати бали'}
      </p>

      <ul>
        {topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

      {/* Некероване поле для експерименту з key */}
      <input type="text" placeholder="Моя нотатка до предмета..." />
    </article>
  );
}
