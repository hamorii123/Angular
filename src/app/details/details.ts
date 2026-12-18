import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { WeatherData, Weather } from '../services/weather-data';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {

  private route = inject(ActivatedRoute);
  private weatherService = inject(WeatherData);
  private cdr = inject(ChangeDetectorRef);

  locationId: string | null = null;
  weather: Weather[] = [];

  loading = true;
  errorMessage = '';

  variant: 1 | 2 = 1;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.locationId = params.get('id');

      if (this.locationId !== null) {
        this.loadWeather(Number(this.locationId));
      }
    });
  }

  loadWeather(id: number): void {
    this.loading = true;
    this.errorMessage = '';
    this.weather = [];

    this.cdr.markForCheck();

    this.weatherService.getWeather(id).subscribe({
      next: (data) => {
        this.weather = data;
        this.loading = false;

        console.log('Pobrane pomiary:', data);

        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Błąd pobierania pomiarów:', error);

        this.errorMessage = 'Nie udało się pobrać danych meteorologicznych.';
        this.loading = false;

        this.cdr.markForCheck();
      }
    });
  }

  changeVariant(variant: 1 | 2): void {
    this.variant = variant;
  }
}
