import {Injectable} from '@angular/core';
@Injectable({
  providedIn: 'root'
})

export class ConferenceService {
  list = [
      {
        id: 1,
        title: 'Conference Angular',
        description: 'Web dev conference and workshop',
        date: '2026-11-20',
        nbrMax: 20,
        nbrReservation: 5,
        picture: 'https://placehold.co/600x350?text=Angular'
      },
      {
        id: 2,
        title: 'Conference AI',
        description: 'Introduction to machine learning and its uses',
        date: '2026-11-25',
        nbrMax: 15,
        nbrReservation: 15,
        picture: 'https://placehold.co/600x350?text=AI'
      },
      {
        id: 3,
        title: 'Conference Cloud',
        description: 'Cloud services, deployment and DevOps',
        date: '2026-11-30',
        nbrMax: 10,
        nbrReservation: 4,
        picture: 'https://placehold.co/600x350?text=Cloud'
      }
    ];
}
