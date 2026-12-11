import { Injectable } from '@angular/core';

export interface Weather {
  locationId: number;
  temperature: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class WeatherData {

  private measurements: Weather[] = [
    {
      locationId: 1,
      temperature: 18,
      humidity: 65,
      pressure: 1015,
      windSpeed: 12,
      description: 'Częściowe zachmurzenie'
    },
    {
      locationId: 2,
      temperature: 22,
      humidity: 50,
      pressure: 1012,
      windSpeed: 8,
      description: 'Słonecznie'
    },
    {
      locationId: 3,
      temperature: 16,
      humidity: 70,
      pressure: 1008,
      windSpeed: 15,
      description: 'Pochmurno'
    },
    {
      locationId: 4,
      temperature: 14,
      humidity: 80,
      pressure: 1010,
      windSpeed: 20,
      description: 'Przelotne opady'
    },
    {
      locationId: 5,
      temperature: 20,
      humidity: 55,
      pressure: 1018,
      windSpeed: 10,
      description: 'Słonecznie'
    }
  ];

  getWeather(locationId: number): Weather | undefined {
    return this.measurements.find(
      measurement => measurement.locationId === locationId
    );
  }
}