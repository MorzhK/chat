import {Button, Form, Input, Alert, Typography, Card} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../app/store';
import {loginUser} from '../../features/usersSlice';
import {Link, useNavigate} from 'react-router-dom';
import {useEffect} from 'react';

const {Title} = Typography;

const LoginPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const {loading, loginError, user} = useSelector((state: RootState) => state.user);

    const onFinish = (values: { username: string; password: string }) => {
        dispatch(loginUser(values));
    };

    useEffect(() => {
        if (user) {
            navigate('/chat');
        }
    }, [user, navigate]);

    return (
        <div style={{display: 'flex', justifyContent: 'center', marginTop: '10vh'}}>
            <Card style={{width: 400}}>
                <Title level={3}>Login</Title>
                {loginError && <Alert message={loginError} type="error" showIcon style={{marginBottom: 16}} />}
                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item label="Username" name="username" rules={[{required: true, message: 'Please enter your username'}]}>
                        <Input />
                    </Form.Item>
                    <Form.Item label="Password" name="password" rules={[{required: true, message: 'Please enter your password'}]}>
                        <Input.Password />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block loading={loading}>
                            Log in
                        </Button>
                    </Form.Item>

                    <div style={{textAlign: 'center'}}>
                        <span>Нет аккаунта? </span>
                        <Link to="/register">Зарегистрироваться</Link>
                    </div>
                </Form>
            </Card>
        </div>
    );
};

export default LoginPage;