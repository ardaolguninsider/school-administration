import { LoginRequestDTO } from './dto/request/LoginRequest.dto';
import { Response } from 'express';
import { LoginResponseDTO } from './dto/response/Login.response.dto';
import { AuthService } from './auth.service';
import { RegisterRequestDTO } from './dto/request/RegisterRequest.dto';
import { RegisterResponseDTO } from './dto/response/Register.response.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(body: LoginRequestDTO, res: Response<LoginResponseDTO>): Promise<void>;
    register(body: RegisterRequestDTO, res: Response<RegisterResponseDTO>): Promise<void>;
    getToken(req: Request): any;
    logout(): void;
    refreshToken(): void;
    guard(req: any): string;
}
