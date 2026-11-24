
import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {
  messages: string[] = [
    'Sami a accepté votre invitation',
    'Sarra a commenté votre publication'
  ];
  afficher: boolean = false;

  afficherNotifications(): void {
    this.afficher = !this.afficher;
  }
}

