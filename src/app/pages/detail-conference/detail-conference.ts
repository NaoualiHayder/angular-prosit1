import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-detail-conference',
  imports: [RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {

  conference!: Conference;
  //URL:id
  constructor(
    private conferenceService: ConferenceService,
    private currentActivatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    console.log(this.currentActivatedRoute.snapshot.params['id']);
    //search conference by ID
    this.conference = this.conferenceService.list.find(
      (conference) => conference.id === +this.currentActivatedRoute.snapshot.params['id']
    )!;
  }
}