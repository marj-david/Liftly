import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '@/app/core/models/user.model';
import { users } from '../../core/data/users.data';

export interface AttendanceRecord {
  id: string;
  user: User;
  timeIn: Date;
  timeOut: Date | null;
  status: 'Active' | 'Completed';
}

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.scss',
})
export class Attendance implements OnInit {
  // All members
  members: User[] = [];

  // Search
  searchQuery: string = '';

  // History and State
  attendanceHistory: AttendanceRecord[] = [];
  selectedFilter: 'today' | 'week' | 'month' = 'today';

  ngOnInit() {
    // Load members from mock data
    this.members = users.filter(u => u.role === 'member');
    
    // Generate some mock history for demonstration
    this.generateMockHistory();
  }

  get filteredUsers(): User[] {
    if (!this.searchQuery.trim()) {
      return [];
    }
    const query = this.searchQuery.toLowerCase().trim();
    return this.members.filter(user => user.fullName.toLowerCase().includes(query));
  }

  get currentlyInGymCount(): number {
    return this.attendanceHistory.filter(record => record.status === 'Active').length;
  }

  get filteredRecords(): AttendanceRecord[] {
    const now = new Date();
    
    return this.attendanceHistory.filter(record => {
      const recordDate = new Date(record.timeIn);
      
      if (this.selectedFilter === 'today') {
        return recordDate.toDateString() === now.toDateString();
      } else if (this.selectedFilter === 'week') {
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return recordDate >= oneWeekAgo && recordDate <= now;
      } else if (this.selectedFilter === 'month') {
        return recordDate.getMonth() === now.getMonth() && recordDate.getFullYear() === now.getFullYear();
      }
      return true;
    }).sort((a, b) => b.timeIn.getTime() - a.timeIn.getTime()); // Sort newest first
  }

  checkIn(user: User) {
    if (user.membership?.isCurrentlyInGym) return;

    if (user.membership) {
      user.membership.isCurrentlyInGym = true;
    }

    const newRecord: AttendanceRecord = {
      id: Math.random().toString(36).substr(2, 9),
      user: user,
      timeIn: new Date(),
      timeOut: null,
      status: 'Active'
    };
    
    this.attendanceHistory.unshift(newRecord); // Add to top
    this.searchQuery = ''; // Clear search after action
  }

  checkOut(user: User) {
    if (user.membership) {
      user.membership.isCurrentlyInGym = false;
    }

    const activeRecord = this.attendanceHistory.find(r => r.user.id === user.id && r.status === 'Active');
    
    if (activeRecord) {
      activeRecord.timeOut = new Date();
      activeRecord.status = 'Completed';
    }
    this.searchQuery = ''; // Clear search after action
  }

  setFilter(filter: 'today' | 'week' | 'month') {
    this.selectedFilter = filter;
  }

  private generateMockHistory() {
    const now = new Date();
    
    if (this.members.length > 0) {
      // Create a completed record for yesterday
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayOut = new Date(yesterday);
      yesterdayOut.setHours(yesterday.getHours() + 1);

      this.attendanceHistory.push({
        id: 'mock1',
        user: this.members[0],
        timeIn: yesterday,
        timeOut: yesterdayOut,
        status: 'Completed'
      });

      // Create an active record for today
      if (this.members.length > 1) {
        const todayIn = new Date(now);
        todayIn.setHours(todayIn.getHours() - 1); // Came in 1 hr ago

        this.members[1].membership!.isCurrentlyInGym = true;

        this.attendanceHistory.push({
          id: 'mock2',
          user: this.members[1],
          timeIn: todayIn,
          timeOut: null,
          status: 'Active'
        });
      }
    }
  }
}
