import {Expose} from "class-transformer";
import {IsNotEmpty, IsString} from "class-validator";

export class SignInUserDto {
    @Expose()
    @IsString()
    @IsNotEmpty()
    password!: string

    @Expose()
    @IsString()
    @IsNotEmpty()
    username!: string
}