import { useState, useEffect } from "react";
import { PieChart, Pie, Cell } from "recharts";
import { riasecMeta } from "../../../data/riasecMeta";

const RiasecChart = ({ data, top }) => {
  const [size, setSize] = useState(window.innerWidth >= 640 ? 250 : 220);

  useEffect(() => {
    const handler = () => setSize(window.innerWidth >= 640 ? 250 : 220);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return (
    <div className="relative sm:w-62.5 sm:h-62.5">
      <PieChart width={size} height={size}>
        <Pie
          data={data}
          dataKey="value"
          innerRadius={70}
          outerRadius={100}
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>
      </PieChart>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <p className="text-xs text-gray-500">Top Interest</p>
        <p className="font-bold text-sm">
          {riasecMeta[top].label}
        </p>
      </div>
    </div>
  );
};

export default RiasecChart;