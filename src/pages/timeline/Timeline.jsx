import React, { useContext, useState } from "react";
import { TimelineContext } from "../../context/TimelineContext";
import { FaCommentDots, FaVideo, FaUserFriends } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";

const Timeline = () => {
     const { timelineOpen, setTimelineOpen } = useContext(TimelineContext);

     const [filter, setFilter] = useState("all");
     const filteredTimeline =
          filter === "all"
               ? timelineOpen
               : timelineOpen.filter((item) => item.type === filter);

     
  return (
    <div className="container mx-auto px-10 mt-4 space-y-4">
      <div>
        <h2 className="font-bold text-3xl text-gray-800">Timeline</h2>
      </div>

      <select
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">Filter timeline</option>
        <option value="Call">Call</option>
        <option value="Text">Text</option>
        <option value="Video Call">Video Call</option>
        <option value="Meetup">Meetup</option>
      </select>

      {filteredTimeline.length === 0 ? (
        <p className="text-center text-sm text-gray-400 mt-2">
          No timeline data available
        </p>
      ) : (
        filteredTimeline.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 bg-white border border-gray-300 rounded-xl px-4 py-3 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              {item.type === "Text" && <FaCommentDots />}
              {item.type === "Call" && <FiPhoneCall />}
              {item.type === "Video Call" && <FaVideo />}
              {item.type === "Meetup" && <FaUserFriends />}
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800">
                {item.type}{" "}
                <span className="text-gray-500 font-normal">
                  with {item.name}
                </span>
              </p>
              <p className="text-xs text-gray-400">{item.date}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Timeline;
