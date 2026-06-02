"use client";

import { useEffect, useRef, useState } from "react";
import {
  IAgoraRTCClient,
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
  IAgoraRTCRemoteUser,
} from "agora-rtc-sdk-ng";

import { Button } from "@/components/ui/button";
import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";

const APP_ID = process.env.NEXT_PUBLIC_AGORA_APP_ID!;

interface VideoRoomProps {
  channelName: string;
  token: string;
  uid: string | number;
}

export default function VideoRoom({ channelName, token, uid }: VideoRoomProps) {
  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const localVideoRef = useRef<HTMLDivElement>(null);

  const remoteVideoRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);

  const [localTracks, setLocalTracks] = useState<{
    video?: ICameraVideoTrack;
    audio?: IMicrophoneAudioTrack;
  }>({});

  const [remoteUsers, setRemoteUsers] = useState<IAgoraRTCRemoteUser[]>([]);

  // INIT
  const joinedRef = useRef(false);

  useEffect(() => {
    const init = async () => {
      const AgoraRTC = (await import("agora-rtc-sdk-ng")).default;

      const client = AgoraRTC.createClient({
        mode: "rtc",
        codec: "vp8",
      });

      clientRef.current = client;

      await client.join(APP_ID, channelName, token, uid);

      const [audioTrack, videoTrack] =
        await AgoraRTC.createMicrophoneAndCameraTracks();

      setLocalTracks({
        audio: audioTrack,
        video: videoTrack,
      });

      videoTrack.play(localVideoRef.current!);

      await client.publish([audioTrack, videoTrack]);

      client.on("user-published", async (user, mediaType) => {
        await client.subscribe(user, mediaType);

        if (mediaType === "video") {
          setRemoteUsers((prev) => [...prev, user]);
        }

        if (mediaType === "audio") {
          user.audioTrack?.play();
        }
      });

      client.on("user-left", (user) => {
        setRemoteUsers((prev) => prev.filter((u) => u.uid !== user.uid));
      });
    };

    // THIS IS THE FIX (PREVENT DOUBLE JOIN)
    if (joinedRef.current) return;
    joinedRef.current = true;

    if (channelName && token && uid) {
      init();
    }

    return () => {
      clientRef.current?.leave();
      joinedRef.current = false;
    };
  }, [channelName, token, uid]);

  // attach remote videos properly
  useEffect(() => {
    remoteUsers.forEach((user) => {
      const ref = remoteVideoRefs.current[user.uid];
      if (ref && user.videoTrack) {
        user.videoTrack.play(ref);
      }
    });
  }, [remoteUsers]);

  // TOGGLES
  const toggleMic = async () => {
    if (localTracks.audio) {
      await localTracks.audio.setEnabled(!micOn);
      setMicOn(!micOn);
    }
  };

  const toggleCamera = async () => {
    if (localTracks.video) {
      await localTracks.video.setEnabled(!cameraOn);
      setCameraOn(!cameraOn);
    }
  };

  const leaveCall = async () => {
    localTracks.audio?.close();
    localTracks.video?.close();

    await clientRef.current?.leave();

    window.history.back();
  };

  return (
    <div className="flex min-h-screen flex-col bg-black">
      {/* VIDEO GRID */}
      <div className="grid flex-1 grid-cols-1 gap-4 p-4 md:grid-cols-2">
        {/* LOCAL */}
        <div className="relative overflow-hidden rounded-2xl bg-zinc-900">
          <div ref={localVideoRef} className="h-full w-full" />

          <div className="absolute bottom-3 left-3 rounded bg-black/50 px-3 py-1 text-sm text-white">
            You
          </div>
        </div>

        {/* REMOTE */}
        {remoteUsers.map((user) => (
          <div
            key={user.uid}
            ref={(el) => {
              remoteVideoRefs.current[user.uid] = el;
            }}
            className="relative overflow-hidden rounded-2xl bg-zinc-900"
          >
            <div className="absolute bottom-3 left-3 rounded bg-black/50 px-3 py-1 text-sm text-white">
              User {user.uid}
            </div>
          </div>
        ))}
      </div>

      {/* CONTROLS */}
      <div className="flex items-center justify-center gap-4 border-t border-zinc-800 bg-zinc-950 p-6">
        <Button variant={micOn ? "default" : "destructive"} onClick={toggleMic}>
          {micOn ? <Mic /> : <MicOff />}
        </Button>

        <Button
          variant={cameraOn ? "default" : "destructive"}
          onClick={toggleCamera}
        >
          {cameraOn ? <Video /> : <VideoOff />}
        </Button>

        <Button variant="destructive" onClick={leaveCall}>
          <PhoneOff />
        </Button>
      </div>
    </div>
  );
}
