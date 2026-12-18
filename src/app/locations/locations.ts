import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { LocationsData, Location } from '../services/locations-data';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-locations',
  standalone: true,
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
  private cdr = inject(ChangeDetectorRef);

  locations: Location[] = [];
  loading = true;
  errorMessage = '';

  variant: 1 | 2 = 1;

  ngOnInit(): void {
    this.locationsService.getLocations().subscribe({
      next: (data) => {
        this.locations = data;
        this.loading = false;

        console.log('Pobrane lokalizacje:', data);

        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Błąd pobierania lokalizacji:', error);

        this.errorMessage = 'Nie udało się pobrać lokalizacji z serwera.';
        this.loading = false;

        this.cdr.markForCheck();
      }
    });
  }

  changeVariant(variant: 1 | 2): void {
    this.variant = variant;
  }
}
