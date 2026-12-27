import { Component, OnInit, signal } from '@angular/core';
import { OrganizerService } from '../../services/organizer-service';
import { Organizer } from '../../models/organizers';
import { UpperCasePipe } from '@angular/common'; 
@Component({
  selector: 'app-organizers',
  standalone:true,
  imports: [UpperCasePipe], 
  templateUrl: './organizers.html',
  styleUrl: './organizers.css',
})
export class Organizers implements OnInit {
  listOrganizers = signal<Organizer[]>([]);

  constructor(private organizerService: OrganizerService) {

  }
  
  ngOnInit(): void {
    this.organizerService.getAll().subscribe((data: Organizer[])=>{
      this.listOrganizers.set(data);
    });
   
  }
  delete(id: number): void {
    this.organizerService.delete(id).subscribe(() => {
      this.listOrganizers.update(list =>
        list.filter(organizer => organizer.id !== id)
      );
    });
  }
}
