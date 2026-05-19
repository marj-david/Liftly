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

export const users: User[] = [
    admin,
    new User(3232, 'ivan@gmail.com', '12345', 'Ivan Ivanovic', 'member', true, ivanMembership),
    new User(3673, 'petar@gmail.com', '12345', 'Petar Petrovic', 'member', true, petarMembership),
    new User(7890, 'david@gmail.com', '12345', 'David Davidovic', 'member', true, davidMembership),
    new User(2345, 'jelena@gmail.com', '12345', 'Jelena Jelic', 'member', true, jelenaMembership),
    new User(4567, 'maria@gmail.com', '12345', 'Maria Marić', 'trainer'),
];