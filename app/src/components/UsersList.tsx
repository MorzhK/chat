import {List} from 'antd';
import React from "react";

const UsersList: React.FC<{ users: string[] }> = ({users}) => {
    return (
        <List
            size="small"
            dataSource={users}
            renderItem={(user) => <List.Item>{user}</List.Item>}
        />
    );
};

export default UsersList;