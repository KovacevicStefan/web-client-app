import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  private readonly API_URL = 'http://77.42.42.186:8081/api';

  constructor(private http: HttpClient) { }

    public getAllMessages(): Observable<any[]> {
      return this.http.get<any[]>(`${this.API_URL}/messages`).pipe(
        catchError((error: HttpErrorResponse) => {
          console.error(`Error while fetching messages: ${error.message}`);
          return of([]);
        })
      );
    }

    public getMessage(): Observable<any> {
      return this.http.get<any>(`${this.API_URL}/message`).pipe(
        catchError((error: HttpErrorResponse) => {
          console.error(`Error while fetching message: ${error.message}`);
          return of(null);
        })
      );
    }

  public addMessage (message: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/message`, message).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error("Cannot create message.");
        return of ([]);
      })
    )
  }

}
