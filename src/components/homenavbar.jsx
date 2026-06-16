import { Button } from "@mantine/core";
import { IconDeviceComputerCamera } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { IconHistory } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContex";
import { useState } from "react";

export default function HomeNavbar() {
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/auth");
  };

  const { userData } = useAuth();

  return (
    <div className="fixed top-6 left-0 right-0 z-50">
      <div
        className="
          max-w-6xl
          mx-auto
          px-8
          h-20
          rounded-3xl
          flex
          items-center
          justify-between
          bg-white/10
          backdrop-blur-xl
          border
          border-white/20
        "
      >
        {/* Logo */}
        <Link to={'/home'} className="flex items-center gap-3">
          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-[#5b7cff]
              flex
              items-center
              justify-center
            "
          >
            <IconDeviceComputerCamera
              size={24}
              color="white"
            />
          </div>

          <h1 className="text-3xl font-bold text-white">
            QuickMeet
          </h1>
        </Link>
            {/* Right Side */}
            <div className="flex items-center gap-4">
  <Button
    px={6}
    radius="xl"
    variant="light"
    leftSection={<IconHistory size={18} />}
    styles={{
      section: {
        marginRight: 2,
      },
    }}
    onClick={() => navigate("/history")}
  >
    All History
  </Button>

  <Button
    radius="xl"
    color="red"
    onClick={handleLogout}
  >
    Logout
  </Button>

  {/* Avatar + Dropdown */}
  <div className="relative">
    <div
      onClick={() => setShowProfile(!showProfile)}
      className="
        w-11 h-11
        rounded-full
        bg-[#5b7cff]
        flex items-center justify-center
        font-bold text-white
        cursor-pointer
        hover:ring-2 hover:ring-white/30
        transition
      "
    >
      {userData?.name?.charAt(0)?.toUpperCase() || "A"}
    </div>

    {showProfile && (
      <div
        className="
          absolute top-14 right-0
          w-55
        bg-[#132652]
          border border-white/10
          rounded-xl
          shadow-2xl
          overflow-hidden
        "
      >
        <div className="px-3 py-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div
              className="
                w-10 h-10 rounded-full
                bg-[#5b7cff]
                flex items-center justify-center
                font-bold text-white
              "
            >
              {userData?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div>
              <p className="font-semibold text-white">
                {userData?.name}
              </p>

              <p className="text-sm text-slate-400">
                @{userData?.username}
              </p>
            </div>
          </div>
        </div>

        <div className="py-0.2">
          <button
            onClick={() => navigate("/history")}
            className="
              w-full text-left
              px-4 py-2
              hover:bg-white/10
              transition
            "
          >
            History
          </button>
        </div>

        <div className="border-t border-white/10 py-0.2">
          <button
            onClick={handleLogout}
            className="
              w-full text-left
              px-4 py-2
              text-red-400
              hover:bg-red-500/10
              transition
            "
          >
            Sign out
          </button>
        </div>
      </div>
    )}
  </div>
          
        </div>
      </div>
    </div>
  );
}