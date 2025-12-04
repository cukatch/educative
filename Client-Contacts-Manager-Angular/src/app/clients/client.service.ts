import { Injectable } from '@angular/core';
import { Client } from './client';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private readonly clientAPIUrl = `${environment.apiUrl}/clients`;

  constructor(private readonly httpClient: HttpClient) {}

  /**
   * Creates a new client
   * @param client The client data to save
   * @returns Observable of the created client
   */
  save(client: Client): Observable<Client> {
    return this.httpClient.post<Client>(this.clientAPIUrl, client).pipe(
      catchError((error) => this.handleError(error, 'Failed to save client'))
    );
  }

  /**
   * Retrieves a client by their ID
   * @param clientId The unique identifier of the client
   * @returns Observable of the client
   */
  getClientByID(clientId: string): Observable<Client> {
    return this.httpClient.get<Client>(`${this.clientAPIUrl}/${clientId}`).pipe(
      catchError((error) => this.handleError(error, 'Failed to load client details'))
    );
  }

  /**
   * Retrieves all clients
   * @returns Observable of client array
   */
  getClients(): Observable<Client[]> {
    return this.httpClient.get<Client[]>(this.clientAPIUrl).pipe(
      catchError((error) => this.handleError(error, 'Failed to load clients'))
    );
  }

  /**
   * Deletes a client by their ID
   * @param clientId The unique identifier of the client to delete
   * @returns Observable of void
   */
  deleteClient(clientId: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.clientAPIUrl}/${clientId}`).pipe(
      catchError((error) => this.handleError(error, 'Failed to delete client'))
    );
  }

  /**
   * Updates an existing client
   * @param client The client data to update
   * @returns Observable of the updated client
   */
  updateClient(client: Client): Observable<Client> {
    return this.httpClient.put<Client>(this.clientAPIUrl, client).pipe(
      catchError((error) => this.handleError(error, 'Failed to update client'))
    );
  }

  /**
   * Searches for clients by firstname
   * @param searchTerm The search term to filter clients
   * @returns Observable of matching clients
   */
  search(searchTerm: string): Observable<Client[]> {
    const trimmedTerm = searchTerm.trim();
    const options = trimmedTerm ? { params: new HttpParams().set('firstname', trimmedTerm) } : {};
    return this.httpClient.get<Client[]>(this.clientAPIUrl, options).pipe(
      catchError((error) => this.handleError(error, 'Failed to search clients'))
    );
  }

  /**
   * Handles HTTP errors
   * @param error The error object
   * @param userMessage User-friendly error message
   * @returns Observable that throws an error
   */
  private handleError(error: Error, userMessage: string): Observable<never> {
    console.error(`${userMessage}:`, error);
    return throwError(() => new Error(userMessage));
  }
}

