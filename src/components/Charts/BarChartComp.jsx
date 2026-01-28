import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { isWithinLastWeek } from "../../utils/dateUtils";

const COLORS = ["#4f46e5", "#22c55e", "#f97316", "#ef4444"];

const BarChartComp = ({ habits }) => {
  const weeklyHabits = habits.filter((h) => isWithinLastWeek(h.date));

  const data = weeklyHabits.map((h) => ({
    date: h.date,
    count: Object.values(h.habits).filter(Boolean).length,
  }));

  return (
    <div>
      <h2>Top Habits (Last Week)</h2>

      <div id="bar-chart">
        <BarChart width={300} height={200} data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count">
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </div>
    </div>
  );
};

export default BarChartComp;
