import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StudentsLead } from '../models/students-lead.model';

@Injectable({
  providedIn: 'root'
})
export class StudentsLeadService {

  private apiUrl = 'https://internify-latest.onrender.com/api/StudentsLead';

  constructor(private http: HttpClient) {}

  getAll(): Observable<StudentsLead[]> {
    return this.http.get<StudentsLead[]>(this.apiUrl);
  }

  create(data: StudentsLead): Observable<StudentsLead> {
    return this.http.post<StudentsLead>(this.apiUrl, data);
  }

  update(id: number, data: StudentsLead): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
