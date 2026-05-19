import { UserMembership } from './user-membership.model';

export class User {
    id: number;
    email: string;
    password: string;
    fullName: string;
    role: 'admin' | 'member' | 'trainer';
    isActive: boolean;
    membership?: UserMembership;

    constructor(
        id: number,
        email: string,
        password: string,
        fullName: string,
        role: 'admin' | 'member' | 'trainer' = 'member',
        isActive: boolean = true,
        membership?: UserMembership
    ) {
        this.id = id;
        this.email = email;
        this.password = password;
        this.fullName = fullName;
        this.role = role;
        this.isActive = isActive;
        this.membership = membership;
    }
}
