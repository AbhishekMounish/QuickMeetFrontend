import { Button } from "@mantine/core";
import { IconVideo,IconDeviceComputerCamera, } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
const [scrolled, setScrolled] = useState(false);

useEffect(() => {
const handleScroll = () => {
setScrolled(window.scrollY > 50);
};
window.addEventListener("scroll", handleScroll);

return () => {
  window.removeEventListener("scroll", handleScroll);
};

}, []);

return ( <div className="fixed top-6 left-0 right-0 z-50">
<div
className={`           max-w-6xl
          mx-auto
          px-8
          h-20
          rounded-3xl
          flex
          items-center
          justify-between
          transition-all
          duration-300
          ${
            scrolled
              ? "bg-white shadow-lg border border-slate-200"
              : "bg-white/10 backdrop-blur-xl border border-white/20"
          }
        `}
>
{/* Logo */} <div className="flex items-center gap-3"> <div
         className="
           w-12
           h-12
           rounded-2xl
           bg-blue-600
           flex
           items-center
           justify-center
         "
       > <IconDeviceComputerCamera size={24} color="white" /> </div>
      <h1
        className={`
          text-3xl
          font-bold
          transition-colors
          duration-300
          ${
            scrolled
              ? "text-slate-900"
              : "text-white"
          }
        `}
      >
        QuickMeet
      </h1>
    </div>

    {/* Nav Links */}
    <div
      className={`
        hidden
        md:flex
        gap-10
        font-medium
        transition-colors
        duration-300
        ${
          scrolled
            ? "text-slate-700"
            : "text-slate-200"
        }
      `}
    >
      <a href="#" className="hover:text-blue-600 transition">
        Features
      </a>

      <a href="#" className="hover:text-blue-600 transition">
        Pricing
      </a>

      <a href="#" className="hover:text-blue-600 transition">
        Security
      </a>

      <a href="#" className="hover:text-blue-600 transition">
        About
      </a>
    </div>

    {/* Right Side */}
    <div className="flex items-center gap-6">
      <Link
      to={'/auth'}
        className={`
          font-medium
          transition-colors
          duration-300
          ${
            scrolled
              ? "text-slate-700"
              : "text-slate-200"
          }
        `}
      >
        Login
      </Link>

      <Button
       component={Link}
        to="/home"
        radius="xl"
        size="md"
        color="#4f90ee"
      >
        Get Started
      </Button>
    </div>
  </div>
</div>

);
}
