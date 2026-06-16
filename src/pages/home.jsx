import HomeNavbar from "../components/homenavbar";
import { useNavigate,Navigate } from "react-router-dom";
import { TextInput } from "@mantine/core";
import { useAuth } from "../contexts/AuthContex";
import {
  IconPlus,
  IconVideo,
  IconHistory,
} from "@tabler/icons-react";
import { useState,useEffect } from "react";

function Home() {
  const navigate = useNavigate();

  const [meetingcode, setMeetingcode] = useState("");


  if (!localStorage.getItem("token")) {
    return <Navigate to="/auth" replace />;
  }



  const {getHistory,addUserHistory}= useAuth();
  const handleJoinVideocall = async () => {
    await addUserHistory(meetingcode);
    if (!meetingcode.trim()) return;
    navigate(`/meeting/${meetingcode}`);
  };



  const handleCreateMeeting = () => {
    const roomId = Math.random().toString(36).substring(2, 10);
    navigate(`/meeting/${roomId}`);
  };


   const [recentmeeting,setRecentmeeting]=useState([]);
  
      useEffect(()=>{
          const fetchHistory= async ()=>{
              try{
                  const history = await getHistory();
  
                 setRecentmeeting(history)
  
              }catch(e){
  
              }
          }
  
          fetchHistory();
  
      },[])

  return (
    <div
      className="min-h-screen text-white"
      style={{
        background:
          "linear-gradient(180deg,#071a3d 0%,#1d3270 55%,#5a6fda 100%)",
      }}
    >
      {/* Navbar */}
      <HomeNavbar />

      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Welcome */}
        <h2 className="text-4xl font-bold mt-25 mb-2">
          Welcome back !
        </h2>

        <p className="text-slate-300 mb-10">
          Start a new meeting or continue collaborating.
        </p>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">

          {/* Create Meeting */}
          <div
            onClick={handleCreateMeeting}
            className="
              bg-[#5b7cff]
              hover:bg-[#6b88ff]
              rounded-3xl
              p-7
              text-left
              transition
              shadow-xl
              cursor-pointer
            "
          >
            <IconPlus size={32} />

            <h3 className="text-2xl font-bold mt-4">
              Create Meeting
            </h3>

            <p className="text-blue-100 mt-2">
              Start an instant video meeting.
            </p>
          </div>

          {/* Join Meeting */}
          <div
            className="
              bg-[#132652]
              border
              border-white/10
              rounded-3xl
              p-7
              backdrop-blur-xl
              hover:border-[#5b7cff]
              transition
            "
          >
            <IconVideo size={32} />

            <h3 className="text-2xl font-bold mt-4">
              Join Meeting
            </h3>

            <p className="text-slate-300 mt-2 mb-4">
              Enter a meeting code and join.
            </p>

            <TextInput
              placeholder="Enter Meeting Code"
              value={meetingcode}
              onChange={(e) => setMeetingcode(e.target.value)}
              radius="xl"
              size="md"
            />

            <button
              onClick={handleJoinVideocall}
              className="
                mt-4
                w-full
                bg-[#254ff8]
                hover:bg-[#244be4]
                rounded-xl
                py-3
                font-semibold
                transition
              "
            >
              Join Now
            </button>
          </div>

        </div>

        {/* Recent Meetings */}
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
            {recentmeeting.length} Meetings
          </span>
        </div>

        {recentmeeting.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400">
              No meeting history found
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentmeeting.slice(0,5).map((item) => (
              <div
                key={item._id}
                className="
                  bg-[#304fab]
                  hover:bg-[#00238a]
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
                    bg-[#03ad86]
                    hover:bg-[#08fe7b]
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

export default Home;