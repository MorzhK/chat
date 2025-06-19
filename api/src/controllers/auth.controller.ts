import {AuthService} from "../services/auth.service";
import {RequestHandler} from "express";
import {plainToInstance} from "class-transformer";
import {RegisterUserDto} from "../dto/register-user.dto";
import {SignInUserDto} from "../dto/sign-in-user.dto";
import {validate} from "class-validator";
import {formatErrors} from "../helpers/formatErrors";
import {IRequestWithUser} from "../interfaces/IRequestWithUser";

export class AuthController {
    private service: AuthService

    constructor() {
        this.service = new AuthService()
    }

    signIn: RequestHandler = async (req, res): Promise<void> => {
        try {
            const signInUserDto = plainToInstance(SignInUserDto, req.body);
            const user = await this.service.signIn(signInUserDto);
            res.send(user);
        } catch (e) {
            res.status(400).send({ error: { message: (e as Error).message } });
        }

    };
    register: RequestHandler = async (req, res): Promise<void> => {
        try {
            const registerUserDto = plainToInstance(RegisterUserDto, req.body);
            const errors = await validate(registerUserDto, {
                whitelist: true,
                validationError: { target: false, value: false }
            });
            if (errors.length > 0) {
                res.status(400).send(formatErrors(errors));
                return;
            }
            const user = await this.service.register(registerUserDto);
            res.send(user);
        } catch (e) {
            if ((e as { code: string }).code === "ER_DUP_ENTRY") {
                res.status(400).send({ error: { message: "User already exists" } });
            } else {
                res.status(500).send({ error: { message: "Oops, something went wrong" } });
            }
        }
    };


    secret: RequestHandler = async (req, res): Promise<any> => {
        try {
            const token = req.header('Authorization')
            if (!token) return res.status(401).send({error: {message: 'No token present'}})

            const user = await this.service.getUserByToken(token)
            if (!user) return res.status(401).send({error: {message: 'Wrong token'}})
            return res.send({message: `some secret message`})
        } catch (e) {
            return res.status(500).send({error: {message: 'Internal server error'}})
        }
    }

    logout: RequestHandler = async (req: IRequestWithUser, res) => {
        if (!req.user?.token) {
            res.send({ message: "success" });
            return;
        }
        try {
            const { token } = req.user;
            await this.service.logout(token);
        } catch (e) {
            res.status(500).send({ error: { message: "Internal server error" } });
        }
        res.send({ message: "success" });

    };
}