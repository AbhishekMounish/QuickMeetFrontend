import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContex";
import { useNavigate } from "react-router-dom";
import HomeNavbar from "../components/homenavbar";

export default function History(){
    const navigate=useNavigate();
    const {getHistory} =useAuth();

    const [ meeting,setMeeting]=useState([]);

    useEffect(()=>{
        const fetchHistory= async ()=>{
            try{
                const history = await getHistory();

                setMeeting(history);

            }catch(e){

            }
        }

        fetchHistory();

    },[])
   

   return (
  <div className="min-h-screen bg-gradient-to-b from-[#061B4D] to-[#4F67D8] py-12">
    
    <HomeNavbar />

    <div className="max-w-5xl mx-auto pt-24 px-6">

      <div
        className="
          bg-[#132652]/80
          backdrop-blur-xl
          rounded-3xl
          border border-white/10
          p-6
        "
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">
            All Meetings
          </h3>

          <span className="text-slate-400 text-sm">
            {meeting.length} Meetings
          </span>
        </div>

        {meeting.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400">
              No meeting history found
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {meeting.map((item) => (
              <div
                key={item._id}
                className="
                  bg-[#1d3270]
                  hover:bg-[#27408c]
                  transition
                  rounded-2xl
                  p-5
                  flex
                  items-center
                  justify-between
                "
              >
                <div>
                  <h4 className="font-semibold text-lg text-white">
                    Meeting
                  </h4>

                  <p className="text-slate-300">
                    Code: {item.meetingCode}
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                   {new Date(item.date).toLocaleString("en-IN", {
                     day: "numeric",
                     month: "short",
                     year: "numeric",
                     hour: "2-digit",
                     minute: "2-digit",
                    })}
                 </p>   

                  {item.createdAt && (
                    <p className="text-sm text-slate-400 mt-1">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => naviagte(`/${item.meetingCode}`)}
                  className="
                    bg-[#5b7cff]
                    hover:bg-[#6b88ff]
                    text-white
                    px-4
                    py-2
                    rounded-xl
                    font-medium
                    transition
                  "
                >
                  Rejoin
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  </div>
);

    


}