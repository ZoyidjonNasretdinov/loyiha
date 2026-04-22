import { Model } from 'mongoose';
import { User, UserDocument } from './user.entity';
export declare class UserService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    findByEmail(email: string): Promise<UserDocument | null>;
    findById(id: string): Promise<UserDocument | null>;
    create(user: Partial<User>): Promise<UserDocument>;
    verifyUser(email: string): Promise<void>;
}
