import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-not-found',
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css'
})
export class NotFound {

  private router = inject(Router);

  variant: 1 | 2 = 1;

  get currentUrl(): string {
    return this.router.url;
  }

  changeVariant(variant: 1 | 2): void {
    this.variant = variant;
  }
}
