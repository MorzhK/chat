import {
    Layout,
    Row,
    Col,
    Typography,
    List,
    Card,
    Input,
    Button
} from 'antd';
import {useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector, useStore} from 'react-redux';
import {useNavigate} from 'react-router-dom';
import {connectWebSocket, sendMessage} from '../../wb/chatSocket';
import {AppDispatch, RootState} from '../../app/store';
import AppToolBar from '../AppToolBar/AppToolBar';

const {Content} = Layout;
const {TextArea} = Input;

const ChatPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useStore();
    const navigate = useNavigate();

    const {messages, onlineUsers} = useSelector((state: RootState) => state.messenger);
    const user = useSelector((state: RootState) => state.user.user);

    const [text, setText] = useState('');
    const connected = useRef(false);

    useEffect(() => {
        if (!user) {
            navigate('/');
        }
    }, [user, navigate]);

    useEffect(() => {
        if (user && !connected.current) {
            connectWebSocket(dispatch, store.getState);
            connected.current = true;
        }
    }, [dispatch, user, store]);

    const handleSend = () => {
        const trimmed = text.trim();
        if (trimmed) {
            sendMessage(trimmed);
            setText('');
        }
    };

    return (
        <Layout style={{minHeight: '100vh'}}>
            <AppToolBar />
            <Content style={{padding: 24}}>
                <Row gutter={16}>
                    <Col span={18}>
                        <Card title="Чат">
                            <List
                                dataSource={messages}
                                renderItem={(msg) => (
                                    <List.Item>
                                        <List.Item.Meta
                                            title={<strong>{msg.username}</strong>}
                                            description={msg.text}
                                        />
                                        <div style={{fontSize: 12}}>
                                            {new Date(msg.createdAt).toLocaleTimeString()}
                                        </div>
                                    </List.Item>
                                )}
                            />
                            <TextArea
                                rows={3}
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                onPressEnter={(e) => {
                                    if (!e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                placeholder="Напишите сообщение..."
                                style={{marginTop: 16}}
                            />
                            <Button type="primary" onClick={handleSend} style={{marginTop: 8}}>
                                Отправить
                            </Button>
                        </Card>
                    </Col>
                    <Col span={6}>
                        <Card title="Онлайн">
                            <List
                                dataSource={onlineUsers}
                                renderItem={(username, index) => (
                                    <List.Item key={`${username}-${index}`}>
                                        {username}
                                        {username === user?.username && <span style={{color: 'gray'}}> (вы)</span>}
                                    </List.Item>
                                )}
                            />
                        </Card>
                    </Col>
                </Row>
            </Content>
        </Layout>
    );
};

export default ChatPage;