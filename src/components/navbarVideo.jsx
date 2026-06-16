import { Button } from "@mantine/core";
import { IconDeviceComputerCamera } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

export default function VideoNavBar() {
  const navigate = useNavigate();

  const handleLeave = () => {
navigate("/");
};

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
        <div className="flex items-center gap-3">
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
        </div>
      </div>
    </div>
  );
}