import React, { useEffect, useState } from "react";
import { GridLoader } from "react-spinners";


// const friendsPromise = fetch("/data.json").then((res) => res.json());
const Friends = () => {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/data.json");
      const data = await res.json();


      setTimeout(() => {
        setLoading(false);
      }, 2000);

      setFriends(data);
      // setLoading(false);
    };
    fetchData();
  }, []);


  const statusColor = {
    Overdue: "bg-red-500",
    "On-Track": "bg-green-700",
    "Almost Due": "bg-yellow-400",
  };

  if (loading) {
    return <div className="flex justify-center items-center">
        <GridLoader color="#244D3F" size={10} />
      </div>
  }

  
  
  return (
    <div className="container mx-auto bg-[#F8FAFC] px-4 sm:px-8 lg:px-16 py-3 my-10">
      <h2 className="font-semibold text-2xl text-[#1F2937]">Your Friends</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {friends.map((friend) => (
          <div
            key={friend.id}
            className="p-4 rounded-2xl text-center bg-white shadow-sm 
             transition-all duration-300 ease-out
             hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02]
             border border-transparent hover:border-gray-200"
          >
            <img
              src={friend.avatar}
              alt={friend.name}
              className="w-16 h-16 mx-auto rounded-full 
               transition-transform duration-300 
               hover:scale-110"
            />
            <h3 className="font-bold mt-2 text-[#1F2937]">{friend.name}</h3>
            <p className="text-sm text-[#64748B]">{friend.lastInteraction}</p>
            <div className="flex flex-col items-center justify-center gap-2 mt-3">
              <div
                className="badge text-sm badge-success rounded-full
              transition-all duration-300 hover:scale-105"
              >
                {friend.tags}
              </div>
              <div
                className={`badge text-white text-sm rounded-full
                    transition-all duration-300 hover:scale-105 ${statusColor[friend.status] || "bg-gray-400"}`}
              >
                {friend.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Friends;
