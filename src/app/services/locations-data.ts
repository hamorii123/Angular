import { Injectable } from '@angular/core';

export interface Location {
  id: number;
  name: string;
  country: string;
}

@Injectable({
  providedIn: 'root'
})
export class LocationsData {

  private locations: Location[] = [
    { id: 1, name: 'Szczecin', country: 'Polska' },
    { id: 2, name: 'Warszawa', country: 'Polska' },
    { id: 3, name: 'Kraków', country: 'Polska' },
    { id: 4, name: 'Gdańsk', country: 'Polska' },
    { id: 5, name: 'Wrocław', country: 'Polska' }
  ];

  getLocations(): Location[] {
    return this.locations;
  }
}