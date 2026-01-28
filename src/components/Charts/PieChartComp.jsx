import { PieChart, Pie, Tooltip, Cell } from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b"];

const PieChartComp = ({ habits }) => {
  const totals = {
    Reading: 0,
    Exercise: 0,
    Meditation: 0,
  };

  habits.forEach((h) => {
    if (h.habits.reading) totals.Reading++;
    if (h.habits.exercise) totals.Exercise++;
    if (h.habits.meditation) totals.Meditation++;
  });

  const data = Object.keys(totals).map((key) => ({
    name: key,
    value: totals[key],
  }));

  return (
    <div>
      <h2>Average Completions</h2>

      <PieChart width={300} height={200}>
        <Pie data={data} dataKey="value" label>
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
};

export default PieChartComp;
