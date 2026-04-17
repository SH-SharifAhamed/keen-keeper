import { useState } from "react";
import { TimelineContext } from "./TimelineContext";


const TimeLineProvider = ({ children }) => {

   const [timelineOpen, setTimelineOpen] = useState([]);

  const data = {
    timelineOpen,
    setTimelineOpen,
  };

  return (
    <TimelineContext.Provider value={data}>
      {children}
    </TimelineContext.Provider>
  );
};

export default TimeLineProvider;
