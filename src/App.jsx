import { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import HabitForm from "./components/HabitForm/HabitForm";
import HabitList from "./components/HabitList/HabitList";
import BarChartComp from "./components/Charts/BarChartComp";
import PieChartComp from "./components/Charts/PieChartComp";

function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : [];
  });

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (habit) => {
    setHabits([...habits, habit]);
    setShowForm(false);
  };

  return (
    <div className="container">
      <Header />

      <h2>Update Today's Progress</h2>

      <button onClick={() => setShowForm(!showForm)}>+ Add data</button>

      {showForm && <HabitForm addHabit={addHabit} />}

      <HabitList habits={habits} />

      <PieChartComp habits={habits} />
      <BarChartComp habits={habits} />
    </div>
  );
}

export default App;
