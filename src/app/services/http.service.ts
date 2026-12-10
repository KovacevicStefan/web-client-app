import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Message {
  id?: number;
  heading: string;
  description: string;
  creationDate?: string | null;
}

export interface ImageRecord {
  id?: number;
  url: string;
  creationDate?: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  private readonly API_URL = '/api';

  constructor(private http: HttpClient) { }

  public getAllMessages(): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.API_URL}/messages`);
  }

  public getLastMessage(): Observable<Message> {
    return this.http.get<Message>(`${this.API_URL}/messages/last`);
  }

  public addMessage(message: Pick<Message, 'heading' | 'description'>): Observable<Message> {
    return this.http.post<Message>(`${this.API_URL}/messages`, message);
  }

  public getImages(): Observable<ImageRecord[]> {
    return this.http.get<ImageRecord[]>(`${this.API_URL}/images`);
  }

  public addImage(file: File): Observable<ImageRecord> {
    const formData = new FormData();
    formData.append('file', file, file.name);
    return this.http.post<ImageRecord>(`${this.API_URL}/images`, formData);
  }
}
