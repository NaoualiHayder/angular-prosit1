import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  urlbackend: string = "http://localhost:8081/api/conferences";
  constructor(private http: HttpClient) {

  }
  getAll() {
    return this.http.get<Conference[]>(this.urlbackend);
  }
  delete(id: number) {
    return this.http.delete(`${this.urlbackend}/${id}`);
  }
  getById(id: number) {
    return this.http.get<Conference>(`${this.urlbackend}/${id}`);
  }
  addConference(conference: Conference) {
    return this.http.post<Conference>(this.urlbackend, conference);
  }
  updateConference(conference: Conference) {
    return this.http.put<Conference>(
      `${this.urlbackend}/${conference.id}`,
      conference
    );
  }
  reserve(id: number) {
    return this.http.post<Conference>(`${this.urlbackend}/${id}/reservations`, {});
  }
}

