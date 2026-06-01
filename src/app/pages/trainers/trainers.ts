import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { User } from '../../core/models/user.model';
import { users } from '../../core/data/users.data';

export interface Trainer {
  id: number;
  fullName: string;
  email: string;
  specializations: string[];
  schedule: string;
  assignedMembers: User[];
  gradientClass: string;
}

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './trainers.html',
  styleUrl: './trainers.scss',
})
export class Trainers implements OnInit {
  trainersList: Trainer[] = [];
  allMembers: User[] = [];
  trainerForm: FormGroup;
  
  // Available Specialization options
  availableSpecializations = ['Strength', 'Cardio', 'Rehabilitation', 'Yoga', 'CrossFit', 'Pilates', 'Nutrition'];
  
  // Gradient presets for trainer cards
  gradientPresets = [
    { name: 'Sunset Glow', class: 'from-amber-500 to-orange-600' },
    { name: 'Rose Petal', class: 'from-pink-500 to-rose-600' },
    { name: 'Forest Mint', class: 'from-teal-500 to-emerald-600' },
    { name: 'Royal Indigo', class: 'from-indigo-500 to-purple-600' },
    { name: 'Ocean Breeze', class: 'from-sky-500 to-blue-600' }
  ];

  // Modal states
  isAddEditModalOpen = false;
  isDetailsModalOpen = false;
  modalMode: 'add' | 'edit' = 'add';
  editingTrainerId: number | null = null;
  selectedTrainer: Trainer | null = null;
  selectedSpecs: { [key: string]: boolean } = {};

  // Form assignment helper
  selectedMemberToAssignId: string = '';

  constructor(private fb: FormBuilder) {
    this.trainerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      schedule: ['', Validators.required],
      gradientClass: ['from-blue-500 to-indigo-600', Validators.required]
    });
  }

  ngOnInit() {
    this.allMembers = users.filter(u => u.role === 'member');
    this.initializeMockTrainers();
  }

  initializeMockTrainers() {
    const ivan = this.allMembers.find(m => m.fullName.includes('Ivan')) || this.allMembers[0];
    const petar = this.allMembers.find(m => m.fullName.includes('Petar')) || this.allMembers[1];
    const david = this.allMembers.find(m => m.fullName.includes('David')) || this.allMembers[2];
    const jelena = this.allMembers.find(m => m.fullName.includes('Jelena')) || this.allMembers[3];

    this.trainersList = [
      {
        id: 1,
        fullName: 'Mirko Filipovic',
        email: 'mirko.filipovic@liftly.com',
        specializations: ['Strength', 'CrossFit'],
        schedule: 'Mon, Wed, Fri: 08:00 - 16:00',
        assignedMembers: ivan && david ? [ivan, david] : [],
        gradientClass: 'from-amber-500 to-orange-600'
      },
      {
        id: 2,
        fullName: 'Donna Vekic',
        email: 'donna.vekic@liftly.com',
        specializations: ['Cardio', 'Nutrition'],
        schedule: 'Tue, Thu, Sat: 07:00 - 15:00',
        assignedMembers: petar ? [petar] : [],
        gradientClass: 'from-pink-500 to-rose-600'
      },
      {
        id: 3,
        fullName: 'Domagoj Duvnjak',
        email: 'domagoj.duvnjak@liftly.com',
        specializations: ['Rehabilitation', 'Pilates'],
        schedule: 'Mon, Tue, Thu: 13:00 - 21:00',
        assignedMembers: jelena ? [jelena] : [],
        gradientClass: 'from-teal-500 to-emerald-600'
      },
      {
        id: 4,
        fullName: 'Blanka Vlasic',
        email: 'blanka.vlasic@liftly.com',
        specializations: ['Yoga', 'Nutrition'], // yoga type
        schedule: 'Wed, Fri: 12:00 - 20:00, Sun: 09:00 - 14:00',
        assignedMembers: [],
        gradientClass: 'from-indigo-500 to-purple-600'
      }
    ];

    // Clean up duplicate entries just in case
    this.trainersList.forEach(t => {
      t.specializations = Array.from(new Set(t.specializations));
    });
  }

  // --- Modal Helpers ---
  openAddModal() {
    this.modalMode = 'add';
    this.editingTrainerId = null;
    this.selectedSpecs = {};
    this.availableSpecializations.forEach(spec => {
      this.selectedSpecs[spec] = false;
    });
    this.trainerForm.reset({
      gradientClass: 'from-amber-500 to-orange-600'
    });
    this.isAddEditModalOpen = true;
  }

  openEditModal(trainer: Trainer, event: Event) {
    event.stopPropagation();
    this.modalMode = 'edit';
    this.editingTrainerId = trainer.id;
    
    // Set checkboxes for specializations
    this.selectedSpecs = {};
    this.availableSpecializations.forEach(spec => {
      this.selectedSpecs[spec] = trainer.specializations.includes(spec);
    });

    this.trainerForm.patchValue({
      fullName: trainer.fullName,
      email: trainer.email,
      schedule: trainer.schedule,
      gradientClass: trainer.gradientClass
    });
    this.isAddEditModalOpen = true;
  }

  closeAddEditModal() {
    this.isAddEditModalOpen = false;
  }

  viewTrainerDetails(trainer: Trainer) {
    this.selectedTrainer = trainer;
    this.selectedMemberToAssignId = '';
    this.isDetailsModalOpen = true;
  }

  closeDetailsModal() {
    this.isDetailsModalOpen = false;
    this.selectedTrainer = null;
  }

  // --- Specs Checklist Handler ---
  toggleSpec(spec: string) {
    this.selectedSpecs[spec] = !this.selectedSpecs[spec];
  }

  // --- CRUD Operations ---
  saveTrainer() {
    if (this.trainerForm.invalid) return;

    const formVal = this.trainerForm.value;
    const selectedSpecsList = Object.keys(this.selectedSpecs).filter(k => this.selectedSpecs[k]);

    if (this.modalMode === 'add') {
      const newId = this.trainersList.length > 0 ? Math.max(...this.trainersList.map(t => t.id)) + 1 : 1;
      const newTrainer: Trainer = {
        id: newId,
        fullName: formVal.fullName,
        email: formVal.email,
        schedule: formVal.schedule,
        specializations: selectedSpecsList.length > 0 ? selectedSpecsList : ['Strength'],
        gradientClass: formVal.gradientClass,
        assignedMembers: []
      };
      this.trainersList.push(newTrainer);
    } else if (this.modalMode === 'edit' && this.editingTrainerId !== null) {
      const idx = this.trainersList.findIndex(t => t.id === this.editingTrainerId);
      if (idx !== -1) {
        this.trainersList[idx].fullName = formVal.fullName;
        this.trainersList[idx].email = formVal.email;
        this.trainersList[idx].schedule = formVal.schedule;
        this.trainersList[idx].specializations = selectedSpecsList.length > 0 ? selectedSpecsList : ['Strength'];
        this.trainersList[idx].gradientClass = formVal.gradientClass;

        // Update selectedTrainer if it's currently open
        if (this.selectedTrainer && this.selectedTrainer.id === this.editingTrainerId) {
          this.selectedTrainer = this.trainersList[idx];
        }
      }
    }

    this.closeAddEditModal();
  }

  deleteTrainer(trainerId: number, event: Event) {
    event.stopPropagation();
    if (confirm('Are you sure you want to delete this trainer?')) {
      this.trainersList = this.trainersList.filter(t => t.id !== trainerId);
      if (this.selectedTrainer && this.selectedTrainer.id === trainerId) {
        this.closeDetailsModal();
      }
    }
  }

  // --- Member Assignments ---
  assignMemberToSelectedTrainer() {
    if (!this.selectedTrainer || !this.selectedMemberToAssignId) return;
    
    const memberId = Number(this.selectedMemberToAssignId);
    const member = this.allMembers.find(m => m.id === memberId);
    
    if (member) {
      // Check if already assigned
      const exists = this.selectedTrainer.assignedMembers.some(m => m.id === memberId);
      if (!exists) {
        this.selectedTrainer.assignedMembers.push(member);
        this.selectedMemberToAssignId = ''; // Reset selection
      }
    }
  }

  unassignMemberFromSelectedTrainer(memberId: number) {
    if (!this.selectedTrainer) return;
    this.selectedTrainer.assignedMembers = this.selectedTrainer.assignedMembers.filter(m => m.id !== memberId);
  }

  getUnassignedMembers(trainer: Trainer): User[] {
    // Return members who are not assigned to THIS trainer
    return this.allMembers.filter(m => !trainer.assignedMembers.some(am => am.id === m.id));
  }

  // --- Stats / Metrics ---
  get totalTrainersCount(): number {
    return this.trainersList.length;
  }

  get totalAssignedMembersCount(): number {
    const uniqueAssigned = new Set<number>();
    this.trainersList.forEach(t => {
      t.assignedMembers.forEach(m => uniqueAssigned.add(m.id));
    });
    return uniqueAssigned.size;
  }

  get topSpecialization(): string {
    if (this.trainersList.length === 0) return 'N/A';
    const specCounts: { [key: string]: number } = {};
    this.trainersList.forEach(t => {
      t.specializations.forEach(spec => {
        specCounts[spec] = (specCounts[spec] || 0) + 1;
      });
    });
    let topSpec = 'Strength';
    let maxCount = 0;
    Object.keys(specCounts).forEach(spec => {
      if (specCounts[spec] > maxCount) {
        maxCount = specCounts[spec];
        topSpec = spec;
      }
    });
    return topSpec;
  }
}

