import { Parent } from 'src/_common/typeorm';
import { Repository } from 'typeorm';
export declare class ParentService {
    private readonly parentRepo;
    createParent(data: {
        email: string;
        password: string;
        phone: string;
        name: string;
        lastname: string;
    }): Promise<Parent>;
    isPhoneAvailable(phone: string): Promise<boolean>;
    isEmailAvailable(email: string): Promise<boolean>;
    constructor(parentRepo: Repository<Parent | null>);
    findParentForLogin(emailOrPhone: string, isEmail: boolean): Promise<Parent>;
}
