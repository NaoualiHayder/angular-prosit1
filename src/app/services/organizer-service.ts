import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { Organizer } from '../models/organizers';

@Injectable({
  providedIn: 'root',
})
export class OrganizerService {
  urlbackend:string = "http://localhost:8081/api/organizers";
  constructor(private http: HttpClient) {

  }
  getAll(){ 
    return this.http.get<Organizer[]>(this.urlbackend);
  }
  delete(id: number) {
    return this.http.delete(`${this.urlbackend}/${id}`);
  }
  getById(id: number) {
    return this.http.get<Organizer>(`${this.urlbackend}/${id}`);
  }
  addOrganizer(organizer: Organizer) {
    return this.http.post<Organizer>(this.urlbackend, organizer);
  }
  updateOrganizer(organizer: Organizer) {
    return this.http.put<Organizer>(
      `${this.urlbackend}/${organizer.id}`,
      organizer
    );
  }
  


}
