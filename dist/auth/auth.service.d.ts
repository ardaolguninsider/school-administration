import { LoginRequestDTO } from './dto/request/LoginRequest.dto';
import { ParentService } from 'src/parent/parent.service';
import { RegisterRequestDTO } from './dto/request/RegisterRequest.dto';
import { JwtService } from '@nestjs/jwt';
import { ManagerService } from 'src/manager/manager.service';
export declare class AuthService {
    private readonly parentService;
    private readonly jwtService;
    private readonly managerService;
    register(body: RegisterRequestDTO): Promise<{
        user: any;
        refreshToken: string;
        accessToken: string;
    }>;
    constructor(parentService: ParentService, jwtService: JwtService, managerService: ManagerService);
    login(data: LoginRequestDTO): Promise<{
        user: any;
        refreshToken: string;
        accessToken: string;
    }>;
    private isEmail;
    private isAvailableForRegister;
}
