import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { ConferenceService } from '../../services/conference-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list-conf',
  standalone: true,
  imports: [FormsModule, UpperCasePipe,  RouterLink],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf implements OnInit {

  list: Conference[] = [];
  searchTitle: string = '';
  constructor(private confService: ConferenceService) {}

  ngOnInit(): void {
    this.list = this.confService.list;
    console.log(this.list);
  }

  participate(conf: Conference): void {
      conf.nbrReservation++;
    
  }
}