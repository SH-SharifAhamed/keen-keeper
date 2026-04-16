// import React from "react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GridLoader } from "react-spinners";

const FriendsDetails = () => {
  const { id } = useParams();
  const [friend, setFriend] = useState(null);
  const [loading, setLoading] = useState(true);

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
          <p className="mt-2">Status: {friend.status}</p>
          <p>Tags: {friend.tags}</p>
        </div>

        <div className="card-2 p-2 flex flex-col gap-2">
          <button className={`${cardStyle} w-full text-center ease-out`}>
            Snooze 2 Weeks
          </button>

          <button className={`${cardStyle} w-full text-center ease-out`}>
            Archive
          </button>

          <button
            className={`${cardStyle} text-red-500 font-semibold w-full text-center ease-out`}
          >
            Delete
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
        <div className={`${cardStyle} card-4 w-full ease-out my-2`}>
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
            <div className={`${cardStyle} ease-out`}>
              <h2></h2>
              <p>Call</p>
            </div>
            <div className={`${cardStyle} ease-out`}>
              <h2></h2>
              <p>Text</p>
            </div>
            <div className={`${cardStyle} ease-out`}>
              <h2></h2>
              <p>Video Call</p>
            </div>
          </div>
        </div>
        <div
          className={`${cardStyle} card-5 flex justify-between ease-out mt-2`}
        >
          <h2>Recent Interactions</h2>
          <p>Full History</p>
        </div>
      </div>
    </div>
  );
};

export default FriendsDetails;
