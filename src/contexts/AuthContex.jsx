import React,{createContext,useState,useEffect,useContext} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import  httpStatus from "http-status"; 
import server from "../enviroment";

const Authcontext = createContext();
export const useAuth = ()=>{
    return useContext(Authcontext);

}

let client = axios.create({
    baseURL : `${server}/api/v1/users`
})

export const Authprovider = ({children})=>{
    const [userData,setUserData]= useState({
        "name":"",
        "username":""
    });



    const handleRegister = async (name,username,password)=>{
        try{
            let request = await client.post("/register",{
                name,
                username,
                password,
            })

            if(request.status===httpStatus.CREATED){
                return request.data.message;
            }


        }catch(err){

            throw err;
        }
    }
    const handleLogin = async (username,password)=>{
        {
            let request = await client.post("/login",{
                username,
                password
            });
            if(request.status===httpStatus.OK){
                localStorage.setItem("token",request.data.token);
                localStorage.setItem("userId",request.data.userId);
                  setUserData({
                name: request.data.name,
                username: request.data.username,
            });
    
                 return request.data;

            }
        }
    }

    const getHistory = async () => {
    const userId = localStorage.getItem("userId");

    const response = await client.get(
        `/get_all_activity/${userId}`
    );

    return response.data;
}

const addUserHistory = async (meetingcode)=>{
     const userId = localStorage.getItem("userId");
    try{
        let request= await client.post(`add_to_activity`,{
            id:userId,
            meeting_code: meetingcode

        })

        return request.data;
    }catch(e){
        throw(e)
    }

}


    const data={
        userData,setUserData, handleRegister,handleLogin,getHistory,addUserHistory
    }


    return (
        <Authcontext.Provider value={data}>{children}</Authcontext.Provider>
    )

}