import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Random } from './random/random';
import { List } from './list/list';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Random, List],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  message: string = 'Witaj w mojej aplikacji Angular';
}