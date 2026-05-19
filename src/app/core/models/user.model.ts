import { UserMembership } from './user-membership.model';

export class User {
    id: number;
    email: string;
    password: string;
    fullName: string;
    role: 'admin' | 'member' | 'trainer';
    isActive: boolean;
    membership?: UserMembership;
    attendanceHistory: { date: string; status: 'present' | 'absent' }[] = [];
    paymentHistory: { date: string; amount: number }[] = [];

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
        this.attendanceHistory = [
            { date: '2026-05-01', status: 'present' },
            { date: '2026-05-02', status: 'absent' },
            { date: '2026-05-03', status: 'present' }
        ];
        this.paymentHistory = [
            { date: '2026-01-15', amount: 29.99 },
            { date: '2026-02-15', amount: 29.99 },
            { date: '2026-03-15', amount: 29.99 }
        ];
    }
}
