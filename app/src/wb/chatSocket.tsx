import { AppDispatch } from "../app/store";
import { addMessage, setMessages, setOnlineUsers } from "../features/messengerSlice";
import { RootState } from "../app/store";

let socket: WebSocket | null = null;
let reconnectTimeout: NodeJS.Timeout | null = null;
let manualClose = false;

export const connectWebSocket = (dispatch: AppDispatch, getState: () => RootState) => {
    const token = getState().user.user?.token;
    if (!token) return;

    if (socket && socket.readyState === WebSocket.OPEN) return;

    manualClose = false;

    const ws = new WebSocket(`ws://localhost:8000/chat?token=${token}`);
    socket = ws;

    ws.onopen = () => {
        console.log("WebSocket connected");
    };

    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);

        switch (data.type) {
            case "LAST_MESSAGES":
                dispatch(setMessages(data.messages));
                break;
            case "NEW_MESSAGE":
                dispatch(addMessage(data.message));
                break;
            case "ONLINE_USERS":
                const uniqueUsers = Array.from(new Set(data.users));
                dispatch(setOnlineUsers(uniqueUsers));
                break;
        }
    };

    ws.onclose = () => {
        console.log(" WebSocket closed.");
        socket = null;

        if (!manualClose) {
            reconnectTimeout = setTimeout(() => {
                console.log(" Reconnecting WebSocket...");
                connectWebSocket(dispatch, getState);
            }, 3000);
        }
    };

    ws.onerror = (e) => {
        console.error(" WebSocket error", e);
        ws.close();
    };
};

export const sendMessage = (text: string) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ type: "CREATE_MESSAGE", text }));
    }
};

export const disconnectWebSocket = () => {
    manualClose = true;
    if (reconnectTimeout) clearTimeout(reconnectTimeout);
    if (socket && socket.readyState === WebSocket.OPEN) {
        socket.close();
        socket = null;
        console.log(" WebSocket manually disconnected");
    }
};