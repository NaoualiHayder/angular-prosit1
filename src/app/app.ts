import { Component } from '@angular/core';
import { Footer } from './sharedComponent/footer/footer';
import { RouterOutlet } from '@angular/router';
import { Header } from './sharedComponent/header/header';


@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
}

