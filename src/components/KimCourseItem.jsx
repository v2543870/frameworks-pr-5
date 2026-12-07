export default function KimCourseItem({ title, hours, topics = [] }) {
  const totalHours = hours + 10;

  return (
    <div className="item">
      <h3>{title}</h3>
      <p>Всього годин: {totalHours}</p>
      <ul>
        {topics.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

