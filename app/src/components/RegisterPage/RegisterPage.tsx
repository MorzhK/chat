import {Button, Form, Input, Alert, Typography, Card} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../app/store';
import {registerUser} from '../../features/usersSlice';
import {useNavigate} from 'react-router-dom';
import {useEffect} from 'react';

const {Title} = Typography;

const RegisterPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const {user, registerError, loading} = useSelector((state: RootState) => state.user);

    const onFinish = (values: { username: string; password: string; displayName?: string }) => {
        dispatch(registerUser(values));
    };

    useEffect(() => {
        if (user) {
            navigate('/chat');
        }
    }, [user, navigate]);

    const renderError = () => {
        if (!registerError) return null;

        if (Array.isArray(registerError)) {
            return (
                <Alert
                    message="Validation error"
                    description={
                        <ul>
                            {registerError.map((err, index) => (
                                <li key={index}>{err.messages.join(', ')}</li>
                            ))}
                        </ul>
                    }
                    type="error"
                    showIcon
                    style={{marginBottom: 16}}
                />
            );
        }

        return <Alert message={registerError} type="error" showIcon style={{marginBottom: 16}} />;
    };

    return (
        <div style={{display: 'flex', justifyContent: 'center', marginTop: '10vh'}}>
            <Card style={{width: 400}}>
                <Title level={3}>Register</Title>
                {renderError()}
                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item label="Username" name="username" rules={[{required: true, message: 'Please enter username'}]}>
                        <Input />
                    </Form.Item>
                    <Form.Item label="Display Name" name="displayName">
                        <Input />
                    </Form.Item>
                    <Form.Item label="Password" name="password" rules={[{required: true, message: 'Please enter password'}]}>
                        <Input.Password />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block loading={loading}>
                            Register
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default RegisterPage;