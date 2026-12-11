import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WeatherData, Weather } from '../services/weather-data';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {

  private route = inject(ActivatedRoute);
  private weatherService = inject(WeatherData);

  locationId: string | null = null;
  weather: Weather | undefined;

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
}