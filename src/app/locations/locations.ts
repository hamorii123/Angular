import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocationsData, Location } from '../services/locations-data';

@Component({
  selector: 'app-locations',
  imports: [RouterLink],
  templateUrl: './locations.html',
  styleUrl: './locations.css'
})
export class Locations implements OnInit {

  private locationsService = inject(LocationsData);

  locations: Location[] = [];

  ngOnInit(): void {
    this.locations = this.locationsService.getLocations();
  }
}