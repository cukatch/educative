import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Company } from './company';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private readonly companyAPIUrl = `${environment.apiUrl}/company`;

  constructor(private readonly httpClient: HttpClient) {}

  /**
   * Creates a new company
   * @param company The company data to save
   * @returns Observable of the created company
   */
  save(company: Company): Observable<Company> {
    return this.httpClient.post<Company>(this.companyAPIUrl, company).pipe(
      catchError((error) => this.handleError(error, 'Failed to save company'))
    );
  }

  /**
   * Retrieves all companies
   * @returns Observable of company array
   */
  getCompanyList(): Observable<Company[]> {
    return this.httpClient.get<Company[]>(this.companyAPIUrl).pipe(
      catchError((error) => this.handleError(error, 'Failed to load companies'))
    );
  }

  /**
   * Retrieves a company by its ID
   * @param companyId The unique identifier of the company
   * @returns Observable of the company
   */
  getCompanyByID(companyId: string): Observable<Company> {
    return this.httpClient.get<Company>(`${this.companyAPIUrl}/${companyId}`).pipe(
      catchError((error) => this.handleError(error, 'Failed to load company details'))
    );
  }

  /**
   * Deletes a company by its ID
   * @param companyId The unique identifier of the company to delete
   * @returns Observable of void
   */
  deleteCompany(companyId: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.companyAPIUrl}/${companyId}`).pipe(
      catchError((error) => this.handleError(error, 'Failed to delete company'))
    );
  }

  /**
   * Updates an existing company
   * @param company The company data to update
   * @returns Observable of the updated company
   */
  updateCompany(company: Company): Observable<Company> {
    return this.httpClient.put<Company>(this.companyAPIUrl, company).pipe(
      catchError((error) => this.handleError(error, 'Failed to update company'))
    );
  }

  /**
   * Searches for companies by name
   * @param searchTerm The search term to filter companies
   * @returns Observable of matching companies
   */
  search(searchTerm: string): Observable<Company[]> {
    const trimmedTerm = searchTerm.trim();
    const options = trimmedTerm ? { params: new HttpParams().set('companyName', trimmedTerm) } : {};
    return this.httpClient.get<Company[]>(this.companyAPIUrl, options).pipe(
      catchError((error) => this.handleError(error, 'Failed to search companies'))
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
