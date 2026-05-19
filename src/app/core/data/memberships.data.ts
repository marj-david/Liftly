import { Membership } from '../models/membership.model';

export const memberships: Membership[] = [
    new Membership(1, 'Basic', 29.99, 1),
    new Membership(2, 'Standard', 79.99, 3),
    new Membership(3, 'Premium', 149.99, 6),
    new Membership(4, 'VIP', 279.99, 12)
];