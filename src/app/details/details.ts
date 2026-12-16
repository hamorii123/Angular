import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WeatherData, Weather } from '../services/weather-data';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-details',
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {

  private route = inject(ActivatedRoute);
  private weatherService = inject(WeatherData);

  locationId: string | null = null;
  weather: Weather | undefined;

  variant: 1 | 2 = 1;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.locationId = params.get('id');

      if (this.locationId !== null) {
        this.weather = this.weatherService.getWeather(
          Number(this.locationId)
        );
      }
    });
  }

  changeVariant(variant: 1 | 2): void {
    this.variant = variant;
  }
}
