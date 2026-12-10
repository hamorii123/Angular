import { Component, Input, inject } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  selector: 'app-random',
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css'
})
export class Random {

  private randomService = inject(RandomService);

  @Input() max: number = 10;

  number: number | null = null;

  generateNumber(): void {
    this.number = this.randomService.getRandom(this.max);
  }
}