import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-amis',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './list-amis.html',
  styleUrl: './list-amis.css',
})
export class ListAmis {
  nom: string = 'Ahmed';
  amis: string[] = ['Sami', 'Sarra', 'Amine'];
}