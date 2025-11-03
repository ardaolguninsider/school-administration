import { Manager } from 'src/_common/typeorm';
import { Repository } from 'typeorm';
export declare class ManagerService {
    private readonly managerRepo;
    createManager(data: {
        email: string;
        password: string;
        phone: string;
        name: string;
        lastname: string;
    }): Promise<Manager>;
    isPhoneAvailable(phone: string): Promise<boolean>;
    isEmailAvailable(email: string): Promise<boolean>;
    constructor(managerRepo: Repository<Manager | null>);
    findManagerForLogin(emailOrPhone: string, isEmail: boolean): Promise<Manager>;
}
