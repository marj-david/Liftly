import { User } from '@/app/core/models/user.model';
import { users } from '../../core/data/users.data';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { memberships } from '../../core/data/memberships.data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './members.html',
  styleUrl: './members.scss',
})
export class Members implements OnInit {

  membersList: User[] = [];
  addMemberForm: FormGroup;
  tableColumns = ['Name', 'Email', 'Membership', 'Expiration Date', 'Status', 'Actions'];
  
  // Modal states
  isAddEditModalOpen = false;
  isDetailsModalOpen = false;
  modalMode: 'add' | 'edit' = 'add';
  editingIndex: number | null = null;
  selectedMember: User | null = null;

  constructor(private fb: FormBuilder) {
    this.addMemberForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      membershipPlanId: [''],
      status: ['active']
    });
  }

  ngOnInit() {
    this.membersList = users.filter(u => u.role === 'member');
  }

  openAddModal() {
    this.modalMode = 'add';
    this.editingIndex = null;
    this.addMemberForm.reset({ status: 'active' });
    this.isAddEditModalOpen = true;
  }

  openEditModal(index: number, event: Event) {
    event.stopPropagation();
    this.modalMode = 'edit';
    this.editingIndex = index;
    const member = this.membersList[index];
    this.addMemberForm.patchValue({
      fullName: member.fullName,
      email: member.email,
      membershipPlanId: member.membership?.membershipPlanId || '',
      status: member.membership?.status || 'active'
    });
    this.isAddEditModalOpen = true;
  }

  closeAddEditModal() {
    this.isAddEditModalOpen = false;
  }

  saveMember() {
    if (this.addMemberForm.invalid) return;

    const formVal = this.addMemberForm.value;
    
    if (this.modalMode === 'add') {
      const newId = Math.floor(Math.random() * 10000);
      const newMember = new User(newId, formVal.email, 'password123', formVal.fullName, 'member', true);
      // In a real app, we'd create a proper UserMembership object here
      if (formVal.membershipPlanId) {
         newMember.membership = {
            id: Math.floor(Math.random() * 10000),
            userId: newId,
            membershipPlanId: Number(formVal.membershipPlanId),
            joinDate: new Date(),
            expirationDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
            lastVisit: new Date(),
            status: formVal.status,
            isCurrentlyInGym: false,
            isExpired: () => formVal.status === 'expired'
         } as any;
      }
      this.membersList.push(newMember);
    } else if (this.modalMode === 'edit' && this.editingIndex !== null) {
      const member = this.membersList[this.editingIndex];
      member.fullName = formVal.fullName;
      member.email = formVal.email;
      if (member.membership) {
         member.membership.membershipPlanId = Number(formVal.membershipPlanId);
         member.membership.status = formVal.status;
      }
    }
    
    this.closeAddEditModal();
  }

  deleteMember(index: number, event: Event) {
    event.stopPropagation();
    if(confirm('Are you sure you want to delete this member?')) {
      this.membersList.splice(index, 1);
    }
  }

  viewMemberDetails(member: User) {
    this.selectedMember = member;
    if (!this.selectedMember.paymentHistory || this.selectedMember.paymentHistory.length === 0) {
      this.generatePaymentHistory(this.selectedMember);
    }
    this.isDetailsModalOpen = true;
  }

  closeDetailsModal() {
    this.isDetailsModalOpen = false;
    this.selectedMember = null;
  }

  generatePaymentHistory(member: User) {
    const membership = memberships.find(mem => mem.id === member.membership?.membershipPlanId);
    member.paymentHistory = [
      { date: '2026-03-15', amount: membership?.price || 29.99 },
      { date: '2026-04-15', amount: membership?.price || 29.99 },
      { date: '2026-05-15', amount: membership?.price || 29.99 },
    ];
  }
}
