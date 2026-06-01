import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface AdminProfile {
  fullName: string;
  email: string;
  role: 'admin' | 'staff';
  avatarColorClass: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  adminInfo: AdminProfile = {
    fullName: 'Admin Adminovic',
    email: 'admin@admin.com',
    role: 'admin',
    avatarColorClass: 'from-blue-600 to-indigo-650'
  };

  profileForm!: FormGroup;
  passwordForm!: FormGroup;

  // Notification States
  showProfileSuccess = false;
  showPasswordSuccess = false;
  showPasswordError = false;
  passwordErrorMessage = '';

  // Active admin permissions list for visual checklist
  permissions = [
    { name: 'Full Database Access', granted: true },
    { name: 'Manage Gym Members', granted: true },
    { name: 'Edit Trainer Schedules', granted: true },
    { name: 'Configure Membership Rates', granted: true },
    { name: 'Access Financial Analytics', granted: true },
    { name: 'System Core Preferences', granted: true }
  ];

  // Simulated activity log for a premium enterprise feel
  recentActivities = [
    { action: 'Updated trainer schedule for Mirko Filipovic', time: '10 minutes ago', icon: 'pi-calendar-plus', color: 'text-blue-500 bg-blue-50' },
    { action: 'Approved new Premium Membership plan', time: '2 hours ago', icon: 'pi-credit-card', color: 'text-green-500 bg-green-50' },
    { action: 'Admin session started (Chrome, Windows)', time: '3 hours ago', icon: 'pi-desktop', color: 'text-purple-500 bg-purple-50' },
    { action: 'Backed up database logs to secure cloud', time: 'Yesterday', icon: 'pi-cloud-upload', color: 'text-teal-500 bg-teal-50' }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initForms();
  }

  initForms() {
    this.profileForm = this.fb.group({
      fullName: [this.adminInfo.fullName, Validators.required],
      email: [this.adminInfo.email, [Validators.required, Validators.email]],
      role: [{ value: this.adminInfo.role.toUpperCase(), disabled: true }] // locked for safety
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(5)]],
      confirmPassword: ['', Validators.required]
    });
  }

  saveProfile() {
    if (this.profileForm.invalid) return;

    const formVal = this.profileForm.value;
    this.adminInfo.fullName = formVal.fullName;
    this.adminInfo.email = formVal.email;

    // Show success alert
    this.showProfileSuccess = true;
    setTimeout(() => {
      this.showProfileSuccess = false;
    }, 4000);
  }

  changePassword() {
    if (this.passwordForm.invalid) return;

    const formVal = this.passwordForm.value;

    // 1. Validate current password (simulating checking against "12345")
    if (formVal.currentPassword !== '12345' && formVal.currentPassword !== 'admin') {
      this.passwordErrorMessage = 'Current password is incorrect.';
      this.showPasswordError = true;
      this.showPasswordSuccess = false;
      return;
    }

    // 2. Validate passwords match
    if (formVal.newPassword !== formVal.confirmPassword) {
      this.passwordErrorMessage = 'New passwords do not match.';
      this.showPasswordError = true;
      this.showPasswordSuccess = false;
      return;
    }

    // Success state
    this.showPasswordError = false;
    this.showPasswordSuccess = true;
    this.passwordForm.reset();

    setTimeout(() => {
      this.showPasswordSuccess = false;
    }, 4000);
  }
}

