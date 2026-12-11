import { TestBed } from '@angular/core/testing';

import { LocationsData } from './locations-data';

describe('LocationsData', () => {
  let service: LocationsData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocationsData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
