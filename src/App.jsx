import { useState } from 'react';
import KimSectionBox from './components/KimSectionBox';
import KimSubjectCard from './components/KimSubjectCard';

export default function App() {
  const [subjects, setSubjects] = useState([
    {
      id: 'SUBJ-101',
      subjectName: "Об'єктно-орієнтоване програмування",
      lecturer: 'Ємельянов С. І.',
      credits: 4,
      currentScore: 4,
      topics: [
        'Розробка і виконання програм простої структури',
        'Програми з оператором умови та операторами циклів',
        'Програми, що містять оператори циклу',
      ],
    },
    {
      id: 'SUBJ-102',
      subjectName: 'Прикладне програмування',
      lecturer: 'Ємельянов С. І.',
      credits: 4,
      currentScore: 4,
      room: '207', 
      topics: [
        'Налаштування Git: commit, push, pull, branch',
        'Скрипти на JavaScript: змінні, функції, масиви, async',
        'Модулі CommonJS та JSON',
      ],
    },
    {
      id: 'SUBJ-103',
      subjectName: 'Основи ІТ підприємства',
      lecturer: 'Коломієць А. М.', 
      credits: 3,
      currentScore: 5,
      topics: [
        'Основи бізнес-моделювання у сфері IT',
        'Lean Startup та Agile у розробці IT-продукту',
        'Agile-Scrum: командна симуляція спринту',
      ],
    },
    {
      id: 'SUBJ-104',
      subjectName: 'Фреймворки JS', 
      lecturer: 'Коломієць А. М..', 
      credits: 3,
      currentScore: 80,
      topics: ['Props та композиція', 'Рендеринг списків'],
    },
  ]);

  const reverseOrder = () => setSubjects([...subjects].reverse());

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', fontFamily: 'sans-serif' }}>
      <button onClick={reverseOrder}>🔄 Перевернути порядок карток</button>

      <KimSectionBox
        boxTitle="Мій розклад: 2 семестр"
        studentInfo="Kim Віолетта, КН3-2" 
      >
        {subjects.map((item) => (
          <KimSubjectCard
            key={item.id}
            subjectName={item.subjectName}
            lecturer={item.lecturer}
            credits={item.credits}
            currentScore={item.currentScore}
            room={item.room}
            topics={item.topics}
          />
        ))}
      </KimSectionBox>
    </div>
  );
}
