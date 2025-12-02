import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_BASE_API, {
  transports: ["websocket"]
});

export default socket;