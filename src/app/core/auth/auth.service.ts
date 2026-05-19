import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { users } from '../data/users.data';
import { User } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    public currentUser$ = this.currentUserSubject.asObservable();
    private currentUser: User | null = null;

    constructor() {
        this.loadUserFromStorage();
    }

    login(email: string, password: string): boolean {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            this.currentUserSubject.next(user);
            localStorage.setItem('currentUser', JSON.stringify(user));
            return true;
        }
        return false;
    }

    logout(): void {
        this.currentUser = null;
        this.currentUserSubject.next(null);
        localStorage.removeItem('currentUser');
    }

    isLoggedIn(): boolean {
        return this.currentUser !== null;
    }

    getCurrentUser(): User | null {
        return this.currentUser;
    }

    private loadUserFromStorage(): void {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                this.currentUser = user;
                this.currentUserSubject.next(user);
            } catch (error) {
                console.error('Error loading user from storage:', error);
                localStorage.removeItem('currentUser');
            }
        }
    }
}