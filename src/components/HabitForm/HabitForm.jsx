import { useState } from "react";

const HabitForm = ({ addHabit }) => {
  const [date, setDate] = useState("");
  const [reading, setReading] = useState(false);
  const [exercise, setExercise] = useState(false);
  const [meditation, setMeditation] = useState(false);
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addHabit({
      id: Date.now(),
      date,
      habits: {
        reading,
        exercise,
        meditation,
      },
      description,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <label>
        <input
          type="checkbox"
          name="reading"
          checked={reading}
          onChange={() => setReading(!reading)}
        />
        Reading
      </label>

      <label>
        <input
          type="checkbox"
          name="exercise"
          checked={exercise}
          onChange={() => setExercise(!exercise)}
        />
        Exercise
      </label>

      <label>
        <input
          type="checkbox"
          name="meditation"
          checked={meditation}
          onChange={() => setMeditation(!meditation)}
        />
        Meditation
      </label>

      <input
        type="text"
        placeholder="Enter a short description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
};

export default HabitForm;
