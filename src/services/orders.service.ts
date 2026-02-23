import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Orders } from '../models/orders.model';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {

  private apiUrl = 'https://internify-latest.onrender.com/api/Orders';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Orders[]> {
    return this.http.get<Orders[]>(this.apiUrl);
  }

  getById(id: number): Observable<Orders> {
    return this.http.get<Orders>(`${this.apiUrl}/${id}`);
  }

  create(data: Orders): Observable<Orders> {
    return this.http.post<Orders>(this.apiUrl, data);
  }

  update(id: number, data: Orders): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
