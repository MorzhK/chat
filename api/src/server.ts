import express from 'express';
import cors from 'cors';
import { appDataSource } from './config/dataSource';
import { AuthRoute } from './routes/auth.route';
import { setupChatWebSocket } from './websocket/chat.gateway';
import expressWs from 'express-ws';

const PORT = 8000;

const { app } = expressWs(express());

app.use(cors());
app.use(express.json());

app.use('/auth', new AuthRoute().router);
setupChatWebSocket(app);

appDataSource
    .initialize()
    .then(() => {
        console.log('Database connection established');
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error connecting to the database', error);
    });

