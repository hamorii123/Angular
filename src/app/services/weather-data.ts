import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Weather {
  date: string;
  temperature: number;
  description: string;
}

interface MeasurementResponse {
  _embedded?: {
    measurements: {
      date: string;
      temperature: number;
      description: string;
    }[];
  };
}

@Injectable({
  providedIn: 'root'
})
export class WeatherData {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api/locations';

  getWeather(locationId: number): Observable<Weather[]> {
    return this.http
      .get<MeasurementResponse>(
        `${this.apiUrl}/${locationId}/measurements`
      )
      .pipe(
        map(response => response._embedded?.measurements ?? [])
      );
  }
}
