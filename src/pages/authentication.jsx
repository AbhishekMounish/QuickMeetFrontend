import { IconDeviceComputerCamera } from "@tabler/icons-react";
import React from "react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContex";
import { notifications } from "@mantine/notifications";
import { useNavigate } from "react-router-dom";

export default function Authentication() {
  const navigate = useNavigate();
     const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
  const [isLogin, setIsLogin] = useState(true);

const {handleRegister,handleLogin} = useAuth();

  let handleAuth = async ()=>{
    try{
        setError("");

        if(isLogin){
              console.log(username,password);
            let request = await handleLogin(username,password)
            notifications.show({
            title: "Success",
            message: "Login Successful",
            color: "green",
          });

           navigate("/home");

          

       
        }
         

        if(!isLogin){
           

             if (password !== confirmPassword) {
              setError("Passwords do not match");
              return;
            }
            let result = await handleRegister(name,username,password)
            console.log(result);

            notifications.show({
              title: "Success",
              message: result,
              color: "green",
            });

      // //after register      
             setName("");
            setUsername("");
            setPassword("");
            setConfirmPassword("");

            setIsLogin(true);
             notifications.show({
      title: "Login",
      message: "Please login to continue ",
      color: "yellow",
    });



        }
    }catch(err){
        let message= err.response.data.message;
        setError(message);

          notifications.show({
      title: "Error",
      message: message,
      color: "red",
    });

    }

  }


  return (
    <>
    <div
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg,#071a3d 0%,#1d3270 55%,#5a6fda 100%)",
      }}
    >
      {/* Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-[#5b7cff]/20 blur-[150px] rounded-full" />

      {/* Card */}
      <div
        className="
          relative
          z-10
          w-full
          max-w-[430px]
          p-7
          rounded-[28px]
          bg-[#132652]/85
          backdrop-blur-xl
          border
          border-white/10
          shadow-[0_20px_80px_rgba(0,0,0,0.25)]
        "
      >
        {/* Logo */}
        <div className="flex justify-center">
          <div className="w-12 h-12 rounded-xl bg-[#5b7cff] flex items-center justify-center">
            < IconDeviceComputerCamera size={22} color="white" />
          </div>
        </div>

        <h1 className="text-center text-3xl font-bold text-white mt-4">
          QuickMeet
        </h1>

        <p className="text-center text-slate-300 text-sm mt-1 mb-6">
          {isLogin
            ? "Welcome back to QuickMeet"
            : "Create your account"}
        </p>

        {/* Toggle */}
        <div className="flex bg-[#1d3270] p-1 rounded-xl mb-5">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 rounded-lg font-medium transition ${
              isLogin
                ? "bg-[#5b7cff] text-white"
                : "text-slate-300"
            }`}
          >
            Sign In
          </button>

          <button
            onClick={() =>{ setIsLogin(false)
               setError("");
               setUsername("");
               setPassword("");
               setConfirmPassword("");
               setName("");                             
                           }}
            className={`flex-1 py-2 rounded-lg font-medium transition ${
              !isLogin
                ? "bg-[#5b7cff] text-white"
                : "text-slate-300"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <div className="space-y-3">
          {!isLogin && (
            <input
            name="name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
              type="text"
              placeholder="Full Name"
              className="
                w-full
                px-4
                py-3
                rounded-xl
                bg-[#1d3270]
                border
                border-[#314ea5]
                text-white
                placeholder:text-slate-400
                outline-none
                focus:border-[#5b7cff]
              "
            />
          )}

          <input
           name="username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            type="text"
            placeholder="Username"
            className="
              w-full
              px-4
              py-3
              rounded-xl
              bg-[#1d3270]
              border
              border-[#314ea5]
              text-white
              placeholder:text-slate-400
              outline-none
              focus:border-[#5b7cff]
            "
          />

          <input
           name="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="
              w-full
              px-4
              py-3
              rounded-xl
              bg-[#1d3270]
              border
              border-[#314ea5]
              text-white
              placeholder:text-slate-400
              outline-none
              focus:border-[#5b7cff]
            "
          />

          {!isLogin && (
            <input
            name ="confirmpassword"
             value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
              type="password"
              placeholder="Confirm Password"
              className="
                w-full
                px-4
                py-3
                rounded-xl
                bg-[#1d3270]
                border
                border-[#314ea5]
                text-white
                placeholder:text-slate-400
                outline-none
                focus:border-[#5b7cff]
              "
            />
          )}
        </div>
         {/* Error */}
          {error && (
            <p className="text-red-400 text-sm mt-3">
              {error}
            </p>
          )}

        {/* Button */}
        <button
        onClick={handleAuth}
          className="
            w-full
            mt-5
            py-3
            rounded-xl
            bg-[#5b7cff]
            hover:bg-[#6c89ff]
            text-white
            font-semibold
            transition
          "
        >
          {isLogin ? "Sign In" : "Create Account"}
        </button>

        {/* Footer */}
        <p className="text-center text-slate-300 text-sm mt-5">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <span
                onClick={() => {setIsLogin(false)
                setError("");
               setUsername("");
               setPassword("");
               setConfirmPassword("");
               setName("");   
                }}
                className="text-[#89a2ff] cursor-pointer font-semibold"
              >
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setIsLogin(true)}
                className="text-[#89a2ff] cursor-pointer font-semibold"
              >
                Sign In
              </span>
            </>
          )}
        </p>
      </div>
    </div>
      </>
  );
}