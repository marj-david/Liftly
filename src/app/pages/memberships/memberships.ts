import { Component } from '@angular/core';
import { memberships } from '../../core/data/memberships.data';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-memberships',
  imports: [],
  templateUrl: './memberships.html',
  styleUrl: './memberships.scss',
})
export class Memberships {
  membershipsList = memberships;
  tableColumns = ['Name', 'Price', 'Duration (Months)'];
}
