import { Organizer } from './organizers';

export class Conference {
    id: number;
    title: string;
    description: string;
    date: string;
    nbrMax: number;
    nbrReservation: number;
    picture: string;
    organizers: Organizer[];
}