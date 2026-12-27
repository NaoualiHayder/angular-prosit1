import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { ConferenceService } from '../../services/conference-service';
import { Conference } from '../../models/conference';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list-conf',
  standalone: true,
  imports: [FormsModule, UpperCasePipe,  RouterLink],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf implements OnInit {
  listConferences = signal<Conference[]>([]);
  searchTitle: string = '';

  constructor(private conferenceService: ConferenceService) {

  }

  ngOnInit(): void {
    this.conferenceService.getAll().subscribe((data: Conference[]) => {
      this.listConferences.set(data);
    });
  }

  delete(id: number): void {
    this.conferenceService.delete(id).subscribe(() => {
      this.listConferences.update(list =>
        list.filter(conference => conference.id !== id)
      );
    });
  }

  participate(conf: Conference): void {
    this.conferenceService.reserve(conf.id).subscribe((updated: Conference) => {
      this.listConferences.update(list =>
        list.map(conference => conference.id === updated.id ? updated : conference)
      );
    });
  }
}

