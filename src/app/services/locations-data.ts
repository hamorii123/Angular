
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Location {
  id: number;
  name: string;
  country: string;
}

interface LocationResponse {
  _embedded?: {
    locations: {
      city: string;
      country: string;
      _links: {
        self: {
          href: string;
        };
      };
    }[];
  };
}

@Injectable({
  providedIn: 'root'
})
export class LocationsData {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api/locations';

  getLocations(): Observable<Location[]> {
    return this.http.get<LocationResponse>(this.apiUrl).pipe(
      map(response =>
        (response._embedded?.locations ?? []).map(location => {
          const id = Number(
            location._links.self.href.split('/').pop()
          );

          return {
            id: id,
            name: location.city,
            country: location.country
          };
        })
      )
    );
  }
}
