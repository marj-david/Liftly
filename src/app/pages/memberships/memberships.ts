import { Component } from '@angular/core';
import { memberships } from '../../core/data/memberships.data';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Membership } from '../../core/models/membership.model';

@Component({
  selector: 'app-memberships',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './memberships.html',
  styleUrl: './memberships.scss',
})
export class Memberships {
  membershipsList = memberships;
  tableColumns = ['Name', 'Price', 'Duration (Months)', 'Actions'];

  membershipForm: FormGroup;
  isModalOpen = false;
  modalMode: 'add' | 'edit' = 'add';
  editingIndex: number | null = null;

  constructor(private fb: FormBuilder) {
    this.membershipForm = this.fb.group({
      name: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      durationMonths: [1, [Validators.required, Validators.min(1)]]
    });
  }

  openAddModal() {
    this.modalMode = 'add';
    this.editingIndex = null;
    this.membershipForm.reset({ price: 0, durationMonths: 1 });
    this.isModalOpen = true;
  }

  openEditModal(index: number) {
    this.modalMode = 'edit';
    this.editingIndex = index;
    const membership = this.membershipsList[index];
    this.membershipForm.patchValue({
      name: membership.name,
      price: membership.price,
      durationMonths: membership.durationMonths
    });
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  saveMembership() {
    if (this.membershipForm.invalid) return;

    const formValue = this.membershipForm.value;

    if (this.modalMode === 'add') {
      const newId = Math.floor(Math.random() * 10000);
      const newMembership = new Membership(
        newId,
        formValue.name,
        formValue.price,
        formValue.durationMonths
      );
      this.membershipsList.push(newMembership);
    } else if (this.modalMode === 'edit' && this.editingIndex !== null) {
      const membership = this.membershipsList[this.editingIndex];
      membership.name = formValue.name;
      membership.price = formValue.price;
      membership.durationMonths = formValue.durationMonths;
    }

    this.closeModal();
  }
}
