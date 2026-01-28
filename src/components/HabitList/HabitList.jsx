const HabitList = ({ habits }) => {
  return (
    <div>
      <h2>Recent Habit Completions</h2>

      {habits.map((h) => (
        <div key={h.id} className="card">
          <p>{h.date}</p>
          <p>{h.description}</p>

          {h.habits.reading && <span>Reading </span>}
          {h.habits.exercise && <span>Exercise </span>}
          {h.habits.meditation && <span>Meditation </span>}
        </div>
      ))}
    </div>
  );
};

export default HabitList;
