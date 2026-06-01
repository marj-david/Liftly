import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings implements OnInit {
  settingsForm!: FormGroup;
  showSaveSuccess = false;

  currencies = [
    { code: 'EUR', label: 'Euro (€)' },
    { code: 'USD', label: 'US Dollar ($)' },
    { code: 'GBP', label: 'British Pound (£)' }
  ];

  timezones = [
    { code: 'Europe/Zagreb', label: 'Zagreb (GMT+2)' },
    { code: 'Europe/London', label: 'London (GMT+1)' },
    { code: 'America/New_York', label: 'New York (GMT-4)' }
  ];

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.settingsForm = this.fb.group({
      // Gym Details Group
      gymName: ['Liftly Fitness Zagreb', Validators.required],
      contactPhone: ['+385 1 234 5678', Validators.required],
      supportEmail: ['zagreb@liftly.com', [Validators.required, Validators.email]],
      address: ['Ul. Grada Vukovara 269, Zagreb', Validators.required],
      hoursWeekdays: ['06:00 - 22:00', Validators.required],
      hoursWeekends: ['08:00 - 20:00', Validators.required],

      // System Preferences
      maxCapacity: [120, [Validators.required, Validators.min(10)]],
      currency: ['EUR', Validators.required],
      timezone: ['Europe/Zagreb', Validators.required],

      // Alert Toggles
      checkoutAlerts: [true],
      welcomeEmails: [true],
      membershipReminder: [true]
    });
  }

  saveSettings() {
    if (this.settingsForm.invalid) return;

    // Simulate saving settings (e.g. backend sync)
    this.showSaveSuccess = true;
    setTimeout(() => {
      this.showSaveSuccess = false;
    }, 4000);
  }
}

