import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { users } from '../../core/data/users.data';
import { User } from '../../core/models/user.model';
import { memberships } from '../../core/data/memberships.data';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="grid grid-cols-12 gap-8">
            <!-- Members in Gym Card -->
            <div class="col-span-12 lg:col-span-6">
                <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-8 text-white">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-2xl font-semibold">Members In Gym</h3>
                        <div class="bg-white bg-opacity-20 rounded-full p-3">
                            <i class="pi pi-users text-3xl"></i>
                        </div>
                    </div>
                    <div class="mb-2">
                        <p class="text-5xl font-bold">{{ membersInGym }}</p>
                        <p class="text-blue-100 text-sm mt-2">Currently active</p>
                    </div>
                    <div class="mt-6 pt-6 border-t border-white border-opacity-20">
                        <p class="text-sm text-blue-100">Active Memberships: <span class="font-semibold">{{ activeMemberships }}</span></p>
                    </div>
                </div>
            </div>

            <!-- Total Active Memberships Card -->
            <div class="col-span-12 lg:col-span-6">
                <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-8 text-white">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-2xl font-semibold">Active Memberships</h3>
                        <div class="bg-white bg-opacity-20 rounded-full p-3">
                            <i class="pi pi-check-circle text-3xl"></i>
                        </div>
                    </div>
                    <div class="mb-2">
                        <p class="text-5xl font-bold">{{ activeMemberships }}</p>
                        <p class="text-green-100 text-sm mt-2">Currently valid</p>
                    </div>
                    <div class="mt-6 pt-6 border-t border-white border-opacity-20">
                        <p class="text-sm text-green-100">Expired: <span class="font-semibold">{{ expiredMemberships }}</span></p>
                    </div>
                </div>
            </div>

            <!-- Monthly Revenue Card -->
            <div class="col-span-12 lg:col-span-6">
                <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-8 text-white">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-2xl font-semibold">Monthly Revenue</h3>
                        <div class="bg-white bg-opacity-20 rounded-full p-3">
                            <i class="pi pi-dollar text-3xl"></i>
                        </div>
                    </div>
                    <div class="mb-2">
                        <p class="text-5xl font-bold">{{ monthlyRevenue }}</p>
                        <p class="text-purple-100 text-sm mt-2">Revenue from active memberships</p>
                    </div>
                </div>
            </div>

            <!-- New Members This Month Card -->
            <div class="col-span-12 lg:col-span-6">
                <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-lg p-8 text-white">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-2xl font-semibold">New Members This Month</h3>
                        <div class="bg-white bg-opacity-20 rounded-full p-3">
                            <i class="pi pi-user-plus text-3xl"></i>
                        </div>
                    </div>
                    <div class="mb-2">
                        <p class="text-5xl font-bold">{{ newMembersThisMonth }}</p>
                        <p class="text-orange-100 text-sm mt-2">Joined in May 2026</p>
                    </div>
                </div>
            </div>

            <!-- Peak Gym Hours Card -->
            <div class="col-span-12 lg:col-span-6">
                <div class="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg p-8 text-white">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-2xl font-semibold">Peak Gym Hours</h3>
                        <div class="bg-white bg-opacity-20 rounded-full p-3">
                            <i class="pi pi-clock text-3xl"></i>
                        </div>
                    </div>
                    <div class="mb-2">
                        <p class="text-5xl font-bold">{{ peakGymHours }}</p>
                        <p class="text-red-100 text-sm mt-2">Most active hours</p>
                    </div>
                </div>
            </div>

            <!-- Members List Card -->
            <div class="col-span-12">
                <div class="bg-white dark:bg-surface-900 rounded-2xl shadow-lg p-8">
                    <h3 class="text-2xl font-semibold mb-6 text-surface-900 dark:text-surface-0">Members Status</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div *ngFor="let member of membersList" class="bg-surface-50 dark:bg-surface-800 rounded-lg p-4 border-l-4" [ngClass]="{'border-green-500': member.membership?.isCurrentlyInGym, 'border-gray-300': !member.membership?.isCurrentlyInGym}">
                            <div class="flex items-center justify-between mb-2">
                                <div class="flex items-center gap-2">
                                    <h4 class="font-semibold text-surface-900 dark:text-surface-0">{{ member.fullName }}</h4>
                                    <span *ngIf="member.membership?.isExpired()" class="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100 text-xs font-semibold px-2 py-0.5 rounded">[EXPIRED]</span>
                                </div>
                                <span *ngIf="member.membership?.isCurrentlyInGym" class="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 text-xs font-semibold px-3 py-1 rounded-full">In Gym</span>
                                <span *ngIf="!member.membership?.isCurrentlyInGym && member.membership" class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 text-xs font-semibold px-3 py-1 rounded-full">Offline</span>
                            </div>
                            <p class="text-sm text-muted-color mb-2">{{ member.email }}</p>
                            <div class="text-xs text-muted-color" *ngIf="member.membership">
                                <p class="mb-1">Joined: {{ member.membership.joinDate | date: 'MMM dd, yyyy' }}</p>
                                <p class="mb-1">Expires: {{ member.membership.expirationDate | date: 'MMM dd, yyyy' }}</p>
                                <p>Last Visit: {{ member.membership.lastVisit | date: 'MMM dd, yyyy' }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Add Member Button -->
            <div class="col-span-12">
                <div class="flex justify-end">
                    <button class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
                        Add Member
                    </button>
                </div>
            </div>

            <!-- Create Membership Button -->
            <div class="col-span-12">
                <div class="flex justify-end mt-4">
                    <button class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
                        Create Membership
                    </button>
                </div>
            </div>
        </div>
    `
})
export class Dashboard implements OnInit {
    membersInGym: number = 0;
    totalMembers: number = 0;
    activeMemberships: number = 0;
    expiredMemberships: number = 0;
    membersList: User[] = [];
    monthlyRevenue: number = 0;
    newMembersThisMonth: number = 0;
    peakGymHours: string = '5 PM - 8 PM';

    ngOnInit() {
        this.calculateStats();
    }

    calculateStats() {
        // Filter only members (not admins or trainers)
        const members = users.filter(u => u.role === 'member');
        this.membersList = members;
        this.totalMembers = members.length;

        // Count members currently in gym
        this.membersInGym = members.filter(m => m.membership?.isCurrentlyInGym).length;

        // Count active vs expired memberships
        this.activeMemberships = members.filter(m => m.membership && !m.membership.isExpired()).length;
        this.expiredMemberships = members.filter(m => m.membership && m.membership.isExpired()).length;

        // Calculate monthly revenue using membership prices
        this.monthlyRevenue = members
            .filter(m => m.membership && !m.membership.isExpired())
            .reduce((total, member) => {
                const membership = memberships.find(mem => mem.id === member.membership?.membershipPlanId);
                return total + (membership?.price || 0);
            }, 0);

        // Calculate new members this month (May 2026)
        const currentMonth = new Date(2026, 4); // May 2026
        this.newMembersThisMonth = members.filter(m => {
            const joinDate = m.membership?.joinDate;
            return joinDate && joinDate.getFullYear() === currentMonth.getFullYear() && joinDate.getMonth() === currentMonth.getMonth();
        }).length;
    }
}
