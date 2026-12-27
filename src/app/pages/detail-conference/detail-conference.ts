import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-detail-conference',
  imports: [RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {

  conference = signal<Conference | undefined>(undefined);
  //URL:id
  constructor(
    private conferenceService: ConferenceService,
    private currentActivatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    console.log(this.currentActivatedRoute.snapshot.params['id']);
    //search conference by ID
    const id = +this.currentActivatedRoute.snapshot.params['id'];
    this.conferenceService.getById(id).subscribe((data: Conference) => {
      this.conference.set(data);
    });
  }
}
