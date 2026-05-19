import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        @for (item of model; track item.label) {
            @if (!item.separator) {
                <li app-menuitem [item]="item" [root]="true"></li>
            } @else {
                <li class="menu-separator"></li>
            }
        }
    </ul> `,
})
export class AppMenu {
    model: MenuItem[] = [];

    ngOnInit() {
        this.model = [
            {
                label: 'Main',
                items: [
                    {
                        label: 'Dashboard',
                        icon: 'pi pi-fw pi-home',
                        routerLink: ['/']
                    }
                ]
            },
            {
                label: 'Gym Management',
                items: [
                    {
                        label: 'Attendance',
                        icon: 'pi pi-fw pi-calendar',
                        routerLink: ['/attendance']
                    },
                    {
                        label: 'Members',
                        icon: 'pi pi-fw pi-users',
                        routerLink: ['/members']
                    },
                    {
                        label: 'Membership Plans',
                        icon: 'pi pi-fw pi-id-card',
                        routerLink: ['/memberships']
                    },
                    {
                        label: 'Trainers',
                        icon: 'pi pi-fw pi-user',
                        routerLink: ['/trainers']
                    }
                ]
            },
            {
                label: 'Analytics',
                items: [
                    {
                        label: 'Statistics',
                        icon: 'pi pi-fw pi-chart-bar',
                        routerLink: ['/statistics']
                    }
                  ]
            },
            {
                label: 'Account',
                items: [
                    {
                        label: 'Profile',
                        icon: 'pi pi-fw pi-user-edit',
                        routerLink: ['/profile']
                    },
                    {
                        label: 'Settings',
                        icon: 'pi pi-fw pi-cog',
                        routerLink: ['/settings']
                    }
                ]
            }
        ];
    }
}
