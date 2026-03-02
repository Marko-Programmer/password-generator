import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PasswordService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.api-ninjas.com/v1/passwordgenerator';
  private apiKey = environment.apiKey;

  generateViaApi(length: number): Observable<string> {
    const headers = new HttpHeaders().set('X-Api-Key', this.apiKey);
    const params = new HttpParams().set('length', length.toString());

    return this.http.get<{ random_password: string }>(this.apiUrl, { headers, params })
      .pipe(map(res => res.random_password));
  }

  generateLocal(length: number, digits: boolean, symbols: boolean): Observable<string> {
    let charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (digits) charset += '0123456789';
    if (symbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    let password = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }
    return of(password);
  }
}