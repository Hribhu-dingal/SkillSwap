import { io } from "socket.io-client";

export const socket = io(
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3015",
  {
    transports: ["websocket"],
    autoConnect: true,
  }
);

socket.on("connect", () => {
  // console.log("Connected:", socket.id);
});

socket.on("disconnect", () => {
  // console.log("Disconnected");
});

