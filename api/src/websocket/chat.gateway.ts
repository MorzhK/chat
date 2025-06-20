import WebSocket from 'ws';
import {randomUUID} from 'crypto';
import {AuthService} from '../services/auth.service';
import {Application, Request} from 'express';
import expressWs from 'express-ws';
import {appDataSource} from '../config/dataSource';
import {Message} from '../entities/message.entity';
import {User} from '../entities/user.entity';
import {Repository} from 'typeorm';

interface ActiveConnection {
    ws: WebSocket;
    username: string;
    userId: number;
}

const activeConnections: Record<string, ActiveConnection> = {};

export function setupChatWebSocket(app: Application) {
    expressWs(app);

    const authService = new AuthService();
    const messageRepo: Repository<Message> = appDataSource.getRepository(Message);

    (app as any).ws('/chat', async (ws:WebSocket, req:Request) => {
        const token = req.query.token?.toString();
        if (!token) {
            ws.close(4001, 'No token');
            return;
        }

        const user = await authService.getUserByToken(token);
        if (!user) {
            ws.close(4002, 'Invalid token');
            return;
        }

        const id = randomUUID();
        console.log(`Client connected: ${user.username} (id=${id})`);

        activeConnections[id] = {
            ws,
            username: user.username,
            userId: user.id,
        };

        const messages = await getLastMessages();
        ws.send(JSON.stringify({
            type: 'LAST_MESSAGES',
            messages,
        }));

        broadcastOnlineUsers();

        ws.on('message', async (message: string | Buffer) => {
            const decoded = JSON.parse(message.toString());

            if (decoded.type === 'CREATE_MESSAGE') {
                const newMessage = await saveMessageToDb(user, decoded.text);
                broadcastMessage({
                    username: user.username,
                    text: newMessage.text,
                    createdAt: newMessage.createdAt,
                });
            }
        });

        ws.on('close', () => {
            console.log(`User disconnected: ${user.username}`);
            delete activeConnections[id];
            broadcastOnlineUsers();
        });
    });

    function broadcastOnlineUsers() {
        const users = Object.values(activeConnections).map((c) => c.username);
        const payload = JSON.stringify({type: 'ONLINE_USERS', users});
        Object.values(activeConnections).forEach((c) => c.ws.send(payload));
    }

    function broadcastMessage(message: any) {
        const payload = JSON.stringify({type: 'NEW_MESSAGE', message});
        Object.values(activeConnections).forEach((c) => c.ws.send(payload));
    }

    async function getLastMessages(): Promise<Message[]> {
        return await messageRepo.find({
            order: {createdAt: 'DESC'},
            take: 30,
            relations: ['user'],
        });
    }

    async function saveMessageToDb(user: User, text: string): Promise<Message> {
        const newMessage = messageRepo.create({text, user});
        return await messageRepo.save(newMessage);
    }
}