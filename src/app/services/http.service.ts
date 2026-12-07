import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  private readonly API_URL_MESSAGES = 'http://77.42.42.186:8081/api/messages';

  constructor(private http: HttpClient) { }

    public getAllMessages(): Observable<any[]> {
      return this.http.get<any[]>(`${this.API_URL_MESSAGES}`).pipe(
        catchError((error: HttpErrorResponse) => {
          console.error(`Error while fetching messages: ${error.message}`);
          return of([]);
        })
      );
    }

    public getMessage(id: string): Observable<any> {
      return this.http.get<any>(`${this.API_URL_MESSAGES}/${id}`).pipe(
        catchError((error: HttpErrorResponse) => {
          console.error(`Error while fetching message: ${error.message}`);
          return of(null);
        })
      );
    }

  public addMessage (message: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL_MESSAGES}`, message).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error("Cannot create message.");
        return of ([]);
      })
    )
  }

}
