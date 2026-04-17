import React, { useContext } from "react";
import { Legend, Pie, Tooltip } from "recharts";
import { PieChart } from "recharts";
import { ResponsiveContainer } from "recharts";
import { TimelineContext } from "../../context/TimelineContext";



const Stats = () => {

  const { timelineOpen } = useContext(TimelineContext);
  


  const data = [
    { name: "Call", value: timelineOpen.length, fill: "#0088FE" },
    { name: "Text", value: timelineOpen.length, fill: "#FFBB28" },
    { name: "Video Call", value: timelineOpen.length, fill: "#FF8042" },
  ];


  return (
    <div className="container mx-auto px-10 mt-4 space-y-4">
      <h1 className="text-3xl font-bold my-4">Friendship Analytics</h1>

      <div className="w-full flex justify-center ">
        <p className="font-bold text-[#1F2937]">By Interaction Type</p>
      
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
            cornerRadius="50%"
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
            isAnimationActive={true}
          />
          <Legend />
          <Tooltip />
            </PieChart>
      
      </div>
    </div>
  );
};

export default Stats;
