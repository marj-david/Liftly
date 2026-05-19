import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Notfound } from './app/pages/notfound/notfound';

export const appRoutes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
    {
        path: '',
        loadComponent: () =>
            import('./app/pages/dashboard/dashboard')
                .then(m => m.Dashboard)
    },
    {
        path: 'attendance',
        loadComponent: () =>
            import('./app/pages/attendance/attendance')
                .then(m => m.Attendance)
    },
    {
        path: 'members',
        loadComponent: () =>
            import('./app/pages/members/members')
                .then(m => m.Members)
    },
    {
        path: 'memberships',
        loadComponent: () =>
            import('./app/pages/memberships/memberships')
                .then(m => m.Memberships)
    },
    {
        path: 'trainers',
        loadComponent: () =>
            import('./app/pages/trainers/trainers')
                .then(m => m.Trainers)
    },
    {
        path: 'statistics',
        loadComponent: () =>
            import('./app/pages/statistics/statistics')
                .then(m => m.Statistics)
    },
    {
        path: 'profile',
        loadComponent: () =>
            import('./app/pages/profile/profile')
                .then(m => m.Profile)
    },
    {
        path: 'settings',
        loadComponent: () =>
            import('./app/pages/settings/settings')
                .then(m => m.Settings)
    }
]
    },
    { path: 'notfound', component: Notfound },
    { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' }
];
