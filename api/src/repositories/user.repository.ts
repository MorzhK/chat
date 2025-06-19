import {Repository} from "typeorm";
import {User} from '../entities/user.entity'
import {appDataSource} from "../config/dataSource";
import {SignInUserDto} from "../dto/sign-in-user.dto";
import {RegisterUserDto} from "../dto/register-user.dto";
import {IUser} from "../interfaces/IUser.interface";


export class UserRepository extends Repository<User> {
    constructor() {
        super(User, appDataSource.createEntityManager());
    }

    async signIn(signInUserDto: SignInUserDto): Promise<IUser> {
        const user = await this.findOne({
            select: ['username', 'displayName', 'id', 'password'],
            where: {username: signInUserDto.username}
        });

        if (!user) throw new Error('User with this username not exists');
        const isMatch = await user.comparePassword(signInUserDto.password);
        if (!isMatch) throw new Error('Password is wrong');

        user.generateToken();
        await this.update(user.id, {token: user.token});
        return {
            id: user.id,
            username: user.username,
            displayName: user.displayName,
            token: user.token,
        };
    }

    async register(registerUserDto: RegisterUserDto): Promise<IUser> {
        const userData = this.create(registerUserDto)
        userData.generateToken()
        const user = await this.save(userData)
        delete user.password
        return user
    }

    async getUserByToken(token: string): Promise<User | null> {
        return this.findOneBy({token})
    }

    async clearToken(token: string) {
        const user = await this.getUserByToken(token);
        if (user) {
            user.generateToken();
            await this.save(user);
        }
    }
}