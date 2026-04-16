import React from "react";
import { Pie } from "recharts";
import { PieChart } from "recharts";
// import { RechartsDevtools } from "@recharts/devtools";
import { ResponsiveContainer } from "recharts";







const data = [
  { name: "Group A", value: 400 },
  { name: "Group B", value: 300 },
  { name: "Group C", value: 300 },
  { name: "Group D", value: 200 },
];

const Stats = ({ isAnimationActive = true }) => {
  return (
    <div>
      <h2 className="text-3xl">Stats</h2>

      <PieChart
        style={{
          width: "100%",
          maxWidth: "500px",
          maxHeight: "80vh",
          aspectRatio: 1,
        }}
        responsive
      >
        <Pie
          data={data}
          innerRadius="80%"
          outerRadius="100%"
          // Corner radius is the rounded edge of each pie slice
          cornerRadius="50%"
          fill="#8884d8"
          // padding angle is the gap between each pie slice
          paddingAngle={5}
          dataKey="value"
          isAnimationActive={isAnimationActive}
        />
        <RechartsDevtools />
      </PieChart>
    </div>
  );
};

export default Stats;
