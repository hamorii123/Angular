import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocationsData, Location } from '../services/locations-data';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-locations',
  imports: [
    RouterLink,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './locations.html',
  styleUrl: './locations.css'
})
export class Locations implements OnInit {

  private locationsService = inject(LocationsData);

  locations: Location[] = [];

  // Wybór wyglądu: 1 lub 2
  variant: 1 | 2 = 1;

  ngOnInit(): void {
    this.locations = this.locationsService.getLocations();
  }

  changeVariant(variant: 1 | 2): void {
    this.variant = variant;
  }
}
