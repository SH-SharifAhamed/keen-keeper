import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GridLoader } from "react-spinners";
import { RiNotificationSnoozeLine } from "react-icons/ri";
import { FiArchive } from "react-icons/fi";
import { RiDeleteBin5Line } from "react-icons/ri";
import { FiPhoneCall } from "react-icons/fi";
import { MdOutlineTextsms } from "react-icons/md";
import { FiVideo } from "react-icons/fi";
import { FaHistory } from "react-icons/fa";
import { FaCommentDots, FaVideo, FaUserFriends } from "react-icons/fa";
import { TimelineContext } from "../../context/TimelineContext";
import { toast } from "react-toastify";


const FriendsDetails = () => {



  const { id } = useParams();
  const [friend, setFriend] = useState(null);
  const [loading, setLoading] = useState(true);
  const { timelineOpen, setTimelineOpen } = useContext(TimelineContext);



  const cardStyle =
    "bg-white rounded p-4 border-2 border-gray-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02]";

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const singleFriend = data.find((f) => f.id === Number(id));
        setFriend(singleFriend);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center">
        <GridLoader color="#244D3F" size={10} />
      </div>
    );
  }

  if (!friend) {
    return <p className="text-center mt-10">No Friends Found</p>;
  }

  const statusColor = {
    Overdue: "bg-red-500",
    "On-Track": "bg-green-700",
    "Almost Due": "bg-yellow-400",
  };

  const handleCheckIn = (type) => {
    const newEntry = {
      id: Date.now(),
      type,
      description: `${type} interaction`,
      date: new Date().toLocaleDateString(),
    };

    setTimelineOpen((prev) => [...prev, newEntry]);
     toast(`${type} with ${friend.name}`);
  };

  const handleSnooze = () => {
    const newEntry = {
      id: Date.now(),
      type: "Snooze",
      description: "Snoozed for 2 weeks",
      date: new Date().toLocaleDateString(),
    };

    setTimelineOpen((prev) => [...prev, newEntry]);
  };

  const handleArchive = () => {
    const newEntry = {
      id: Date.now(),
      type: "Archive",
      description: "Friend archived",
      date: new Date().toLocaleDateString(),
    };

    setTimelineOpen((prev) => [...prev, newEntry]);

    setFriend((prev) => ({
      ...prev,
      archived: true,
    }));
  };

  const handleDelete = () => {
    const newEntry = {
      id: Date.now(),
      type: "Delete",
      description: "Friend deleted",
      date: new Date().toLocaleDateString(),
    };
    setTimelineOpen((prev) => [...prev, newEntry]);
    setFriend(null);
  };






  return (
    <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-2 mt-10 text-center bg-[#E9E9E9]">
      <div className="lg:col-span-1">
        <div className={`card-1 row-span-4 ${cardStyle}`}>
          <img
            src={friend.avatar}
            alt={friend.name}
            className="w-24 h-24 mx-auto rounded-full"
          />
          <h2 className="text-2xl font-bold mt-4">{friend.name}</h2>
          <p
            className={`my-2 w-fit mx-auto px-4 py-1 text-sm text-center rounded-full ${statusColor[friend.status] || "bg-gray-400"}`}
          >
            {friend.status}
          </p>
          <div className="badge text-sm badge-success rounded-full">
            {friend.tags}
          </div>
          <h2 className="my-2 text-[#64748B]">{friend.relationship}</h2>
          <p className="text-[#64748B]">Preferred: {friend.email}</p>
        </div>

        <div className="card-2 p-2 flex flex-col gap-2">
          <button
            onClick={handleSnooze}
            className={`${cardStyle} flex gap-3 items-center justify-center w-full text-center ease-out`}
          >
            <RiNotificationSnoozeLine /> Snooze 2 Weeks
          </button>

          <button
            onClick={handleArchive}
            className={`${cardStyle} flex gap-3 w-full justify-center items-center ease-out`}
          >
            <FiArchive /> Archive
          </button>

          <button
            onClick={handleDelete}
            className={`${cardStyle} flex gap-3 justify-center items-center text-red-500 font-semibold w-full text-center ease-out`}
          >
            <RiDeleteBin5Line /> Delete
          </button>
        </div>
      </div>
      <div className="lg:col-span-2">
        <div className="card-3 flex justify-between gap-2">
          <div className={`${cardStyle} w-full text-center ease-out`}>
            <h2>62</h2>
            <p>Days Since Contact</p>
          </div>
          <div className={`${cardStyle} w-full text-center ease-out`}>
            <h2>30</h2>
            <p>Goal (Days)</p>
          </div>
          <div className={`${cardStyle} w-full text-center ease-out`}>
            <h2>Feb 27, 2026</h2>
            <p>Next Due</p>
          </div>
        </div>
        <div className={`${cardStyle} card-4 w-full my-2`}>
          <span className="flex justify-between">
            <h2>Relationship Goal</h2>
            <button>Edit</button>
          </span>
          <p className="mt-2 text-left">
            Connect every <span className="font-bold">30 days</span>
          </p>
        </div>
        <div className="card-5 flex flex-col gap-2  bg-white px-4 py-2 rounded">
          <h2 className="font-bold">Quick Check-In</h2>
          <div className="grid grid-cols-3 gap-2">
            <button
              className={`${cardStyle} ease-out flex flex-col items-center justify-center gap-2`}
              onClick={() => handleCheckIn("Call")}
            >
              <h2 className="text-center">
                <FiPhoneCall />
              </h2>
              <p>Call</p>
            </button>
            <button
              className={`${cardStyle} ease-out flex flex-col items-center justify-center gap-2`}
              onClick={() => handleCheckIn("Text")}
            >
              <h2>
                <MdOutlineTextsms />
              </h2>
              <p>Text</p>
            </button>
            <button
              className={`${cardStyle} ease-out flex flex-col items-center justify-center gap-2`}
              onClick={() => handleCheckIn("Video Call")}
            >
              <h2>
                <FiVideo />
              </h2>
              <p>Video Call</p>
            </button>
          </div>
        </div>

        {/* Timeline call history */}
        <div className={`${cardStyle} card-5 mt-2 p-4`}>
          <div className="flex items-center justify-between border-b pb-2">
            <h2 className="font-semibold text-lg">Recent Interactions</h2>
            <button className="flex items-center gap-1 text-sm text-blue-500 hover:underline">
              <FaHistory /> Full History
            </button>
          </div>

          <div className="mt-3 space-y-3">
            {timelineOpen.length === 0 ? (
              <p className="text-sm text-gray-400 mt-2">
                No recent interactions
              </p>
            ) : (
              timelineOpen.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between py-3 border-b border-gray-200"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-gray-500 text-xl mt-1">
                      {item.type === "Text" && <FaCommentDots />}
                      {item.type === "Call" && <FiPhoneCall />}
                      {item.type === "Video Call" && <FaVideo />}
                      {item.type === "Meetup" && <FaUserFriends />}
                    </div>

                    <div>
                      <p className="font-semibold text-gray-800">{item.type}</p>
                      <p className="text-sm text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 whitespace-nowrap">
                    {" "}
                    {item.date}{" "}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendsDetails;
