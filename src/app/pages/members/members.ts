import { User } from '@/app/core/models/user.model';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-members',
  imports: [],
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
}
