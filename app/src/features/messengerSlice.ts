import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Message {
    username: string;
    text: string;
    createdAt: string;
}

interface ChatState {
    messages: Message[];
    onlineUsers: string[];
}

const initialState: ChatState = {
    messages: [],
    onlineUsers: [],
};

const messengerSlice = createSlice({
    name: 'messenger',
    initialState,
    reducers: {
        setMessages: (state, action: PayloadAction<Message[]>) => {
            state.messages = action.payload;
        },
        addMessage: (state, action: PayloadAction<Message>) => {
            state.messages.push(action.payload);
        },
        setOnlineUsers: (state, action: PayloadAction<string[]>) => {
            state.onlineUsers = action.payload;
        },
    },
});

export const { setMessages, addMessage, setOnlineUsers } = messengerSlice.actions;
export default messengerSlice.reducer;