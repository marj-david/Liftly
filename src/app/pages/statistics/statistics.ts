import { Component, OnInit, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { LayoutService } from '@/app/layout/service/layout.service';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule, ChartModule],
  templateUrl: './statistics.html',
  styleUrl: './statistics.scss',
})
export class Statistics implements OnInit {
  layoutService = inject(LayoutService);

  // Chart Data Signals
  attendanceData = signal<any>(null);
  activeMembersData = signal<any>(null);
  revenueData = signal<any>(null);
  hourlyData = signal<any>(null);
  membershipData = signal<any>(null);

  // Chart Options Signals
  lineOptions = signal<any>(null);
  barOptions = signal<any>(null);
  doughnutOptions = signal<any>(null);

  // Heatmap Data (Busy percentages for average week)
  weeklyHeatmap = [
    { day: 'Mon', percentage: 75, barCount: 7, colorClass: 'bg-orange-500' },
    { day: 'Tue', percentage: 95, barCount: 10, colorClass: 'bg-red-500' },
    { day: 'Wed', percentage: 60, barCount: 6, colorClass: 'bg-amber-500' },
    { day: 'Thu', percentage: 80, barCount: 8, colorClass: 'bg-orange-500' },
    { day: 'Fri', percentage: 90, barCount: 9, colorClass: 'bg-red-500' },
    { day: 'Sat', percentage: 40, barCount: 4, colorClass: 'bg-green-500' },
    { day: 'Sun', percentage: 20, barCount: 2, colorClass: 'bg-emerald-500' }
  ];

  // Dynamic theme updates
  themeEffect = effect(() => {
    this.layoutService.layoutConfig().darkTheme;
    setTimeout(() => this.initCharts(), 150);
  });

  ngOnInit() {
    this.initCharts();
  }

  initCharts() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color') || '#334155';
    const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary') || '#64748b';
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border') || '#e2e8f0';

    // Theme tailored colors
    const primaryColor = documentStyle.getPropertyValue('--p-primary-500') || '#3b82f6';
    const primaryColorLight = documentStyle.getPropertyValue('--p-primary-200') || '#93c5fd';
    const indigoColor = documentStyle.getPropertyValue('--p-indigo-500') || '#6366f1';
    const purpleColor = documentStyle.getPropertyValue('--p-purple-500') || '#a855f7';
    const tealColor = documentStyle.getPropertyValue('--p-teal-500') || '#14b8a6';
    const orangeColor = documentStyle.getPropertyValue('--p-orange-500') || '#f97316';

    // 1. Daily Attendance (Line Chart)
    this.attendanceData.set({
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'This Week',
          data: [42, 58, 36, 48, 52, 28, 14],
          fill: true,
          borderColor: primaryColor,
          backgroundColor: primaryColor + '20', // transparent fill
          tension: 0.4,
          pointStyle: 'circle',
          pointRadius: 6,
          pointHoverRadius: 8
        },
        {
          label: 'Last Week',
          data: [35, 48, 30, 42, 45, 22, 10],
          fill: false,
          borderColor: textColorSecondary,
          borderDash: [5, 5],
          tension: 0.4,
          pointRadius: 4
        }
      ]
    });

    // 2. Most Active Members (Bar Chart - Horizontal)
    this.activeMembersData.set({
      labels: ['Ivan Ivanovic', 'Petar Petrovic', 'David Davidovic', 'Jelena Jelic', 'Maria Marić'],
      datasets: [
        {
          label: 'Visits (This Month)',
          backgroundColor: [primaryColor, indigoColor, purpleColor, tealColor, orangeColor],
          borderRadius: 8,
          data: [26, 22, 19, 15, 12]
        }
      ]
    });

    // 3. Revenue Over Time (Curved Line Chart)
    this.revenueData.set({
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Monthly Revenue ($)',
          data: [1500, 1850, 2400, 3100, 3850, 4600],
          fill: true,
          borderColor: tealColor,
          backgroundColor: tealColor + '15',
          tension: 0.4,
          pointRadius: 5
        }
      ]
    });

    // 4. Attendance by Hour (Bar Chart)
    this.hourlyData.set({
      labels: ['6 AM', '8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM', '10 PM'],
      datasets: [
        {
          label: 'Visits Count',
          backgroundColor: primaryColor,
          hoverBackgroundColor: primaryColor + 'cc',
          borderRadius: 6,
          data: [14, 38, 22, 18, 15, 29, 65, 48, 12]
        }
      ]
    });

    // 5. Membership Distribution (Doughnut Chart)
    this.membershipData.set({
      labels: ['Basic Plan', 'Standard Plan', 'Premium Plan'],
      datasets: [
        {
          data: [18, 32, 14],
          backgroundColor: [primaryColorLight, indigoColor, purpleColor],
          hoverBackgroundColor: [primaryColorLight + 'dd', indigoColor + 'dd', purpleColor + 'dd'],
          borderWidth: 2,
          borderColor: document.documentElement.classList.contains('app-dark') ? '#1e1e24' : '#ffffff'
        }
      ]
    });

    // Standard Options Configuration
    this.lineOptions.set({
      maintainAspectRatio: false,
      aspectRatio: 0.8,
      plugins: {
        legend: {
          labels: {
            color: textColor,
            boxWidth: 12,
            font: { family: 'Inter', weight: 600 }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: textColorSecondary, font: { family: 'Inter' } },
          grid: { color: surfaceBorder, drawBorder: false }
        },
        y: {
          ticks: { color: textColorSecondary, font: { family: 'Inter' } },
          grid: { color: surfaceBorder, drawBorder: false }
        }
      }
    });

    this.barOptions.set({
      maintainAspectRatio: false,
      aspectRatio: 0.8,
      plugins: {
        legend: {
          display: false // hide legend for simple bars
        }
      },
      scales: {
        x: {
          ticks: { color: textColorSecondary, font: { family: 'Inter', weight: 500 } },
          grid: { display: false, drawBorder: false }
        },
        y: {
          ticks: { color: textColorSecondary, font: { family: 'Inter' } },
          grid: { color: surfaceBorder, drawBorder: false }
        }
      }
    });

    this.doughnutOptions.set({
      maintainAspectRatio: false,
      aspectRatio: 0.8,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            color: textColor,
            boxWidth: 10,
            font: { family: 'Inter', weight: 600 }
          }
        }
      }
    });
  }
}

