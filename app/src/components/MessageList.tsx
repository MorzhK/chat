import React from 'react';
import { List, Typography } from 'antd';

interface Message {
    username: string;
    text: string;
    createdAt: string;
}

const MessageList: React.FC<{ messages: Message[] }> = ({ messages }) => {
    return (
        <List
            size="small"
            dataSource={messages}
            renderItem={(item) => (
                <List.Item>
                    <Typography.Text strong>{item.username}</Typography.Text>: {item.text}
                </List.Item>
            )}
            style={{ maxHeight: '50vh', overflowY: 'auto', marginBottom: 16 }}
        />
    );
};

export default MessageList;