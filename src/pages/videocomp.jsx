import  { useEffect, useRef, useState } from 'react'
import VideoNavBar from '../components/navbarVideo';
import { useNavigate,Navigate } from 'react-router-dom';
import io from "socket.io-client";
import server from '../enviroment';
const server_url = server; 
var connections = {};

const peerConfigConnections = {
    "iceServers": [
        { "urls": "stun:stun.l.google.com:19302" }
    ]
}



import React from "react";

import {
  ActionIcon,
  Avatar,
  TextInput,
  Button,
  Paper,
  ScrollArea,
  Indicator,
} from "@mantine/core";

import {
  IconMicrophone,
  IconMicrophoneOff,
  IconVideo,
  IconVideoOff,
  IconScreenShare,
  IconPhoneOff,
  IconMessage,
  IconSend,
} from "@tabler/icons-react";

export default  function VideoComponent(){
  let navigate = useNavigate();

     var socketRef = useRef();
    let socketIdRef = useRef();

    let localVideoref = useRef();

    let [videoAvailable, setVideoAvailable] = useState(true);

    let [audioAvailable, setAudioAvailable] = useState(true);

    let [video, setVideo] = useState();

    let [audio, setAudio] = useState();

    let [screen, setScreen] = useState();

    let [showModal, setModal] = useState(true);

    let [screenAvailable, setScreenAvailable] = useState();

    let [messages, setMessages] = useState([])

    let [message, setMessage] = useState("");

    let [newMessages, setNewMessages] = useState(3);

    let [askForUsername, setAskForUsername] = useState(true);

    let [username, setUsername] = useState("");

    const videoRef = useRef([])

    let [videos, setVideos] = useState([])


 if (!localStorage.getItem("token")) {
    return <Navigate to="/auth" replace />;
  }


      useEffect(() => {
        console.log("HELLO")
        getPermissions();

    },[])

        let getDislayMedia = () => {
        if (screen) {
            if (navigator.mediaDevices.getDisplayMedia) {
                navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
                    .then(getDislayMediaSuccess)
                    .then((stream) => { })
                    .catch((e) => console.log(e))
            }
        }
    }
 const getPermissions = async () => {
        try {
            const videoPermission = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoPermission) {
                setVideoAvailable(true);
                console.log('Video permission granted');
            } else {
                setVideoAvailable(false);
                console.log('Video permission denied');
            }

            const audioPermission = await navigator.mediaDevices.getUserMedia({ audio: true });
            if (audioPermission) {
                setAudioAvailable(true);
                console.log('Audio permission granted');
            } else {
                setAudioAvailable(false);
                console.log('Audio permission denied');
            }

            if (navigator.mediaDevices.getDisplayMedia) {
                setScreenAvailable(true);
            } else {
                setScreenAvailable(false);
            }
              if (videoAvailable || audioAvailable) {
                const userMediaStream = await navigator.mediaDevices.getUserMedia({ video: videoAvailable, audio: audioAvailable });
                if (userMediaStream) {
                    window.localStream = userMediaStream;
                    if (localVideoref.current) {
                        localVideoref.current.srcObject = userMediaStream;
                    }
                }
            }
        } catch (error) {
            console.log(error);
        }
    };

     useEffect(() => {
        if (video !== undefined && audio !== undefined) {
            getUserMedia();
            console.log("SET STATE HAS ", video, audio);

        }


    }, [video, audio])

     let getMedia = () => {
        setVideo(videoAvailable);
        setAudio(audioAvailable);
        connectToSocketServer();

    }


    let getUserMediaSuccess = (stream) => {
        try {
            window.localStream.getTracks().forEach(track => track.stop())
        } catch (e) { console.log(e) }

        window.localStream = stream
        localVideoref.current.srcObject = stream

        for (let id in connections) {
            if (id === socketIdRef.current) continue

            connections[id].addStream(window.localStream)

            connections[id].createOffer().then((description) => {
                console.log(description)
                connections[id].setLocalDescription(description)
                    .then(() => {
                        socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                    })
                    .catch(e => console.log(e))
            })
        }

        stream.getTracks().forEach(track => track.onended = () => {
            setVideo(false);
            setAudio(false);

            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { console.log(e) }

            let blackSilence = (...args) => new MediaStream([black(...args), silence()])
            window.localStream = blackSilence()
            localVideoref.current.srcObject = window.localStream

            for (let id in connections) {
                connections[id].addStream(window.localStream)

                connections[id].createOffer().then((description) => {
                    connections[id].setLocalDescription(description)
                        .then(() => {
                            socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                        })
                        .catch(e => console.log(e))
                })
            }
        })
    }


     let getUserMedia = () => {
        if ((video && videoAvailable) || (audio && audioAvailable)) {
            navigator.mediaDevices.getUserMedia({ video: video, audio: audio })
                .then(getUserMediaSuccess)
                .then((stream) => { })
                .catch((e) => console.log(e))
        } else {
            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { }
        }
    }


      let getDislayMediaSuccess = (stream) => {
        console.log("HERE")
        try {
            window.localStream.getTracks().forEach(track => track.stop())
        } catch (e) { console.log(e) }

        window.localStream = stream
        localVideoref.current.srcObject = stream

        for (let id in connections) {
            if (id === socketIdRef.current) continue

            connections[id].addStream(window.localStream)

            connections[id].createOffer().then((description) => {
                connections[id].setLocalDescription(description)
                    .then(() => {
                        socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                    })
                    .catch(e => console.log(e))
            })
        }

        stream.getTracks().forEach(track => track.onended = () => {
            setScreen(false)

            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { console.log(e) }

            let blackSilence = (...args) => new MediaStream([black(...args), silence()])
            window.localStream = blackSilence()
            localVideoref.current.srcObject = window.localStream

            getUserMedia()

        })
    }

     let gotMessageFromServer = (fromId, message) => {
        var signal = JSON.parse(message)

        if (fromId !== socketIdRef.current) {
            if (signal.sdp) {
                connections[fromId].setRemoteDescription(new RTCSessionDescription(signal.sdp)).then(() => {
                    if (signal.sdp.type === 'offer') {
                        connections[fromId].createAnswer().then((description) => {
                            connections[fromId].setLocalDescription(description).then(() => {
                                socketRef.current.emit('signal', fromId, JSON.stringify({ 'sdp': connections[fromId].localDescription }))
                            }).catch(e => console.log(e))
                        }).catch(e => console.log(e))
                    }
                }).catch(e => console.log(e))
            }

            if (signal.ice) {
                connections[fromId].addIceCandidate(new RTCIceCandidate(signal.ice)).catch(e => console.log(e))
            }
        }
    }


     let connectToSocketServer = () => {
        socketRef.current = io.connect(server_url, { secure: false })

        socketRef.current.on('signal', gotMessageFromServer)

        socketRef.current.on('connect', () => {
            socketRef.current.emit('join-call', window.location.href)
            socketIdRef.current = socketRef.current.id

            socketRef.current.on('chat-message', addMessage)
               socketRef.current.on('user-left', (id) => {

                   console.log("USER LEFT:", id);

                   if (connections[id]) {
                    connections[id].close();
                    delete connections[id];
                   }

                   setVideos(prev =>
                   prev.filter(video => video.socketId !== id)
                   );

                   videoRef.current = videoRef.current.filter(
                   video => video.socketId !== id
                   );
               })               
        
            socketRef.current.on('user-joined', (id, clients) => {
                clients.forEach((socketListId) => {
               
                 if (socketListId === socketIdRef.current) return;
                 if (connections[socketListId]) return;
                 connections[socketListId] = new RTCPeerConnection(peerConfigConnections);
                    // Wait for their ice candidate       
                    connections[socketListId].onicecandidate = function (event) {
                        if (event.candidate != null) {
                            socketRef.current.emit('signal', socketListId, JSON.stringify({ 'ice': event.candidate }))
                        }
                    }

                    // Wait for their video stream
                    connections[socketListId].onaddstream = (event) => {
                        console.log("BEFORE:", videoRef.current);
                        console.log("FINDING ID: ", socketListId);

                        let videoExists = videoRef.current.find(video => video.socketId === socketListId);

                        if (videoExists) {
                            console.log("FOUND EXISTING");

                            // Update the stream of the existing video
                            setVideos(videos => {
                                const updatedVideos = videos.map(video =>
                                    video.socketId === socketListId ? { ...video, stream: event.stream } : video
                                );
                                videoRef.current = updatedVideos;
                                return updatedVideos;
                            });
                        } else {
                            // Create a new video
                            console.log("CREATING NEW");
                            let newVideo = {
                                socketId: socketListId,
                                stream: event.stream,
                                autoplay: true,
                                playsinline: true
                            };

                            setVideos(videos => {
                                const updatedVideos = [...videos, newVideo];
                                videoRef.current = updatedVideos;
                                return updatedVideos;
                            });
                        }
                    };


                    // Add the local video stream
                    if (window.localStream !== undefined && window.localStream !== null) {
                        connections[socketListId].addStream(window.localStream)
                    } else {
                        let blackSilence = (...args) => new MediaStream([black(...args), silence()])
                        window.localStream = blackSilence()
                        connections[socketListId].addStream(window.localStream)
                    }
                })

                if (id === socketIdRef.current) {
                    for (let id2 in connections) {
                        if (id2 === socketIdRef.current) continue

                        try {
                            connections[id2].addStream(window.localStream)
                        } catch (e) { }

                        connections[id2].createOffer().then((description) => {
                            connections[id2].setLocalDescription(description)
                                .then(() => {
                                    socketRef.current.emit('signal', id2, JSON.stringify({ 'sdp': connections[id2].localDescription }))
                                })
                                .catch(e => console.log(e))
                        })
                    }
                }
            })
        })
    }

     let silence = () => {
        let ctx = new AudioContext()
        let oscillator = ctx.createOscillator()
        let dst = oscillator.connect(ctx.createMediaStreamDestination())
        oscillator.start()
        ctx.resume()
        return Object.assign(dst.stream.getAudioTracks()[0], { enabled: false })
    }
    let black = ({ width = 640, height = 480 } = {}) => {
        let canvas = Object.assign(document.createElement("canvas"), { width, height })
        canvas.getContext('2d').fillRect(0, 0, width, height)
        let stream = canvas.captureStream()
        return Object.assign(stream.getVideoTracks()[0], { enabled: false })
    }

    let handleVideo = () => {
        setVideo(!video);
        // getUserMedia();
    }

       let handleAudio = () => {
        setAudio(!audio)
        // getUserMedia();
    }

    useEffect(() => {
        if (screen !== undefined) {
            getDislayMedia();
        }
    }, [screen])
    let handleScreen = () => {
        setScreen(!screen);
    }

    
    let handleEndCall = () => {
        try {
            let tracks = localVideoref.current.srcObject.getTracks()
            tracks.forEach(track => track.stop())
        } catch (e) { }
        window.location.href = "/home"
    }

    let openChat = () => {
        setModal(true);
        setNewMessages(0);
    }
    let closeChat = () => {
        setModal(false);
    }
    let handleMessage = (e) => {
        setMessage(e.target.value);
    }

    const addMessage = (data, sender, socketIdSender) => {
        setMessages((prevMessages) => [
            ...prevMessages,
            { sender: sender, data: data }
        ]);
        if (socketIdSender !== socketIdRef.current) {
            setNewMessages((prevNewMessages) => prevNewMessages + 1);
        }
    };



    let sendMessage = () => {
        console.log(socketRef.current);
        socketRef.current.emit('chat-message', message, username)
        setMessage("");

        // this.setState({ message: "", sender: username })
    }
    
    let connect = () => {
        setAskForUsername(false);
        getMedia();
    }


    
return (
  <div className="min-h-screen bg-gradient-to-b from-[#061B4D] to-[#4F67D8] text-white">
    
    <VideoNavBar></VideoNavBar>
   
    <div className="pt-22">
 
    {askForUsername ? (

      /*
            LOBBY SCREEN
     */

      <div className="flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-10 items-center">

          {/* Left */}
          <div>

            <div className="inline-flex px-4 py-2 rounded-full bg-blue-500/20 text-blue-200 mb-6">
              QUICKMEET LOBBY
            </div>

            <h1 className="text-5xl font-bold leading-tight">
              Ready to join your meeting?
            </h1>

            <p className="mt-4 text-white/70 text-lg">
              Check your camera and microphone before entering the room.
            </p>

            <div className="mt-8 space-y-4">

              <input
                type="text"
                placeholder="Enter your name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

              <button
                onClick={connect}
                className="w-full bg-blue-500 hover:bg-blue-600 transition rounded-2xl py-4 font-semibold"
              >
                Join Meeting
              </button>

            </div>

          </div>

          {/* Right Preview */}
          <div>

            <div className="bg-[#122B6A] border border-white/10 rounded-3xl p-4">

              <div className="aspect-video rounded-2xl overflow-hidden bg-black">

                <video
                  ref={localVideoref}
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                />

              </div>

              <div className="flex justify-center gap-4 mt-5">

                <ActionIcon
                  size={55}
                  radius="xl"
                  color={video ? "blue" : "gray"}
                  onClick={handleVideo}
                >
                  <IconVideo size={22} />
                </ActionIcon>

                <ActionIcon
                  size={55}
                  radius="xl"
                  color={audio ? "blue" : "gray"}
                  onClick={handleAudio}
                >
                  <IconMicrophone size={22} />
                </ActionIcon>

              </div>

            </div>

          </div>

        </div>

      </div>

    ) : (
     <div className="h-[calc(100vh-90px)] px-5 pb-28 pt-8 overflow-y-auto">

  <div className="flex gap-5">

    {/* ================= MAIN SECTION ================= */}
    <div
      className={`
        flex flex-col transition-all duration-300
        ${showModal ? "flex-1" : "w-full"}
      `}
    >

      {/* ================= MAIN VIDEO ================= */}
      <div

        className="
          relative
          w-full
          h-[65vh]
          rounded-3xl
          overflow-hidden
          bg-[#08152F]
          border border-white/10
        "

      >

         <video
          ref={localVideoref}
          autoPlay
          muted
  className="w-full h-full object-cover"
        />        

        <div className="absolute top-4 left-4 bg-black/50 px-4 py-2 rounded-xl">
         You ({username})
        </div>

      </div>

      {/* ================= PARTICIPANTS ================= */}
      {videos.length > 0 && (

        <div className="mt-4">

          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
              xl:grid-cols-5
              gap-3
              max-h-[220px]
              overflow-y-auto
              pr-2
            "
          >

            {videos.map((video) => (

              <div
                key={video.socketId}
                className="
                  h-[100px]
                  rounded-xl
                  overflow-hidden
                  bg-[#102763]
                  border border-white/10
                  cursor-pointer
                  hover:border-blue-500
                  transition-all
                "
              >

                <video
                  autoPlay
                  playsInline
                  ref={(ref) => {
                    if (ref && video.stream) {
                      ref.srcObject = video.stream;
                    }
                  }}
                  className="w-full h-full object-cover"
                />

                 
              </div>

            ))}

          </div>

        </div>

      )}

    </div>

    {/* ================= CHAT PANEL ================= */}
    {showModal && (

      <div
        className="
          w-[340px]
          shrink-0
          h-[66vh]
          bg-[#102763]
          rounded-3xl
          border border-white/10
          flex flex-col
        "
      >

        <div className="p-4 border-b border-white/10 flex justify-between">

          <h2 className="font-bold text-lg">
            Meeting Chat
          </h2>

          <ActionIcon
            variant="light"
            radius="xl"
            onClick={closeChat}
          >
            ✕
          </ActionIcon>

        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">

          {messages.map((msg, index) => (

            <div
              key={index}
              className="bg-white/5 rounded-xl p-3"
            >

              <p className="text-blue-300 font-semibold">
                {msg.sender}
              </p>

              <p className="text-white/80 text-sm">
                {msg.data}
              </p>

            </div>

          ))}

        </div>

        <div className="p-4 border-t border-white/10 flex gap-2">

          <TextInput
            value={message}
            onChange={handleMessage}
            placeholder="Type message..."
            className="flex-1"
          />

          <Button
            radius="xl"
            onClick={sendMessage}
          >
            <IconSend size={18} />
          </Button>

        </div>

      </div>

    )}

  </div>

  {/* ================= CONTROL BAR ================= */}
  <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">

    <div
      className="
        bg-[#102763]
        px-4
        pt-2
        pb-2
        rounded-full
        border border-white/10
        flex gap-4
        shadow-2xl
      "
    >

      <ActionIcon
        size={55}
        radius="xl"
        color={video ? "blue" : "red"}
        onClick={handleVideo}
      >
        {video ? <IconVideo size={25} /> : <IconVideoOff size={25} />}
      </ActionIcon>

      <ActionIcon
        size={55}
        radius="xl"
        color={audio ? "blue" : "red"}
        onClick={handleAudio}
      >
        {audio ? <IconMicrophone size={25} /> : <IconMicrophoneOff size={25} />}
      </ActionIcon>

      {screenAvailable && (
        <ActionIcon
          size={55}
          radius="xl"
          color="indigo"
          onClick={handleScreen}
        >
          <IconScreenShare size={25} />
        </ActionIcon>
      )}

      <Indicator
        label={newMessages}
        disabled={newMessages === 0}
      >
        <ActionIcon
          size={55}
          radius="xl"
          color="grape"
          onClick={() => {
            setModal(!showModal);
            setNewMessages(0);
          }}
        >
          <IconMessage size={25} />
        </ActionIcon>
      </Indicator>

      <ActionIcon
        size={55}
        radius="xl"
        color="red"
        onClick={handleEndCall}
      >
        <IconPhoneOff size={25} />
      </ActionIcon>

    </div>

  </div>

</div>


    )}
    </div>
  </div>
);

   
    
}