export class UserMembership {
    id: number;
    userId: number;
    membershipPlanId: number;
    joinDate: Date;
    expirationDate: Date;
    lastVisit: Date;
    status: 'active' | 'expired' | 'paused';
    isCurrentlyInGym: boolean;

    constructor(
        id: number,
        userId: number,
        membershipPlanId: number,
        joinDate: Date,
        expirationDate: Date,
        lastVisit: Date,
        status: 'active' | 'expired' | 'paused' = 'active',
        isCurrentlyInGym: boolean = false
    ) {
        this.id = id;
        this.userId = userId;
        this.membershipPlanId = membershipPlanId;
        this.joinDate = joinDate;
        this.expirationDate = expirationDate;
        this.lastVisit = lastVisit;
        this.status = status;
        this.isCurrentlyInGym = isCurrentlyInGym;
    }

    isExpired(): boolean {
        return new Date() > this.expirationDate;
    }
}
