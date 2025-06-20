import {UserRepository} from "../repositories/user.repository";
import {IUser} from "../interfaces/IUser.interface";
import {RegisterUserDto} from "../dto/register-user.dto";
import {SignInUserDto} from "../dto/sign-in-user.dto";
import {User} from "../entities/user.entity";

export class AuthService {
    private repository: UserRepository

    constructor() {
        this.repository = new UserRepository()
    }

    signIn = async (signInUserDto: SignInUserDto): Promise<IUser> => {
        return await this.repository.signIn(signInUserDto)
    }

    register = async (registerUserDto: RegisterUserDto): Promise<IUser> => {
        return await this.repository.register(registerUserDto)
    }
    getUserByToken = async (token: string): Promise<User | null> => {
        return await this.repository.getUserByToken(token)
    }
    logout = async (token: string) => {
        await this.repository.clearToken(token);
    };
}