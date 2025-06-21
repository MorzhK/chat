import {Layout, Typography, Button} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {logoutUser} from '../../features/usersSlice';
import {RootState, AppDispatch} from '../../app/store';
import {useNavigate} from 'react-router-dom';
import {disconnectWebSocket} from '../../wb/chatSocket';

const {Header} = Layout;

const AppToolBar = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const user = useSelector((state: RootState) => state.user.user);

    const handleLogout = async () => {
        disconnectWebSocket();
        await new Promise(res=>setTimeout(res, 300))
        await dispatch(logoutUser());
        navigate('/');
    };

    return (
        <Header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Typography.Title level={4} style={{color: 'white', margin: 0}}>
                Messenger
            </Typography.Title>

            {user && (
                <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                    <Typography.Text style={{color: 'white'}}>
                        {user.displayName || user.username}
                    </Typography.Text>
                    <Button onClick={handleLogout} type="primary">
                        Выйти
                    </Button>
                </div>
            )}
        </Header>
    );
};

export default AppToolBar;