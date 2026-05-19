import { User } from '@/app/core/models/user.model';
import { users } from '../../core/data/users.data';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { memberships } from '../../core/data/memberships.data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-members',
  imports: [CommonModule],
  templateUrl: './members.html',
  styleUrl: './members.scss',
})
export class Members {

  membersList: User[] = [];
  addMemberForm: FormGroup;
  tableColumns = ['Name', 'Email', 'Membership', 'Expiration Date', 'Status'];

  constructor(private fb: FormBuilder) {
    this.addMemberForm = this.fb.group({
      name: [''],
      email: [''],
      membership: [''],
      expirationDate: [''],
      status: ['']
    });
  }

  addMember() {
    const newMember: User = this.addMemberForm.value;
    this.membersList.push(newMember);
    this.addMemberForm.reset();
  }

  editMember(index: number, updatedMember: Partial<User>) {
    const member = this.membersList[index];
    this.membersList[index] = { ...member, ...updatedMember };
  }

  deleteMember(index: number) {
    this.membersList.splice(index, 1);
  }

  viewMemberDetails(index: number) {
    const member = this.membersList[index];
    console.log('Attendance History:', member.attendanceHistory);
  }

  viewMembershipDetails(index: number) {
    const member = this.membersList[index];
    console.log('Membership Details:', member.membership);
  }

  generatePaymentHistory(member: User) {
    const membership = memberships.find(mem => mem.id === member.membership?.membershipPlanId);
    member.paymentHistory = [
      { date: '2026-01-15', amount: membership?.price || 0 },
      { date: '2026-02-15', amount: membership?.price || 0 },
      { date: '2026-03-15', amount: membership?.price || 0 },
    ];
  }
}
