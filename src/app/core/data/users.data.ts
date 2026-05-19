import { User } from '../models/user.model';
import { UserMembership } from '../models/user-membership.model';

const admin = new User(1, 'admin@admin.com', '12345', 'Admin Adminovic', 'admin');

// Sample memberships for members
const ivanMembership = new UserMembership(
    101,
    3232,
    1,
    new Date('2024-05-15'),
    new Date('2026-12-31'),
    new Date('2026-05-15'),
    'active',
    true
);

const petarMembership = new UserMembership(
    102,
    3673,
    2,
    new Date('2025-11-30'),
    new Date('2026-11-30'),
    new Date('2026-05-10'),
    'active',
    false
);

const davidMembership = new UserMembership(
    103,
    7890,
    3,
    new Date('2024-01-01'),
    new Date('2026-08-31'),
    new Date('2025-04-01'),
    'active',
    false
);

const jelenaMembership = new UserMembership(
    104,
    2345,
    1,
    new Date('2023-06-01'),
    new Date('2024-05-31'),
    new Date('2024-05-30'),
    'expired',
    false
);

const ivanAttendanceHistory: { date: string; status: 'present' | 'absent' }[] = [
    { date: '2026-05-01', status: 'present' },
    { date: '2026-05-02', status: 'absent' },
    { date: '2026-05-03', status: 'present' }
];

const ivanPaymentHistory = [
    { date: '2026-01-15', amount: 29.99 },
    { date: '2026-02-15', amount: 29.99 },
    { date: '2026-03-15', amount: 29.99 }
];

const petarAttendanceHistory: { date: string; status: 'present' | 'absent' }[] = [
    { date: '2026-05-01', status: 'present' },
    { date: '2026-05-02', status: 'present' },
    { date: '2026-05-03', status: 'absent' }
];

const petarPaymentHistory = [
    { date: '2026-01-15', amount: 79.99 },
    { date: '2026-02-15', amount: 79.99 },
    { date: '2026-03-15', amount: 79.99 }
];

const davidAttendanceHistory: { date: string; status: 'present' | 'absent' }[] = [
    { date: '2026-05-01', status: 'absent' },
    { date: '2026-05-02', status: 'present' },
    { date: '2026-05-03', status: 'present' }
];

const davidPaymentHistory = [
    { date: '2026-01-15', amount: 149.99 },
    { date: '2026-02-15', amount: 149.99 },
    { date: '2026-03-15', amount: 149.99 }
];

const jelenaAttendanceHistory: { date: string; status: 'present' | 'absent' }[] = [
    { date: '2024-05-01', status: 'present' },
    { date: '2024-05-02', status: 'present' },
    { date: '2024-05-03', status: 'absent' }
];

const jelenaPaymentHistory = [
    { date: '2024-01-15', amount: 29.99 },
    { date: '2024-02-15', amount: 29.99 },
    { date: '2024-03-15', amount: 29.99 }
];

export const users: User[] = [
    admin,
    new User(3232, 'ivan@gmail.com', '12345', 'Ivan Ivanovic', 'member', true, ivanMembership),
    new User(3673, 'petar@gmail.com', '12345', 'Petar Petrovic', 'member', true, petarMembership),
    new User(7890, 'david@gmail.com', '12345', 'David Davidovic', 'member', true, davidMembership),
    new User(2345, 'jelena@gmail.com', '12345', 'Jelena Jelic', 'member', true, jelenaMembership),
    new User(4567, 'maria@gmail.com', '12345', 'Maria Marić', 'trainer'),
];

users[1].attendanceHistory = ivanAttendanceHistory;
users[1].paymentHistory = ivanPaymentHistory;
users[2].attendanceHistory = petarAttendanceHistory;
users[2].paymentHistory = petarPaymentHistory;
users[3].attendanceHistory = davidAttendanceHistory;
users[3].paymentHistory = davidPaymentHistory;
users[4].attendanceHistory = jelenaAttendanceHistory;
users[4].paymentHistory = jelenaPaymentHistory;