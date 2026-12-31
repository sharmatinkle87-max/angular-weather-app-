import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiKey = 'b86bd5e8705f3d054798e38847cf5e09';
  private baseUrl = 'https://' + 'api.openweathermap.org/data/2.5';

  constructor(private http: HttpClient) {}

  getWeather(city: string) {
    const current = this.http.get(`${this.baseUrl}/weather?q=${city}&units=metric&appid=${this.apiKey}`);
    const forecast = this.http.get(`${this.baseUrl}/forecast?q=${city}&units=metric&appid=${this.apiKey}`);
    return forkJoin({ current, forecast });
  }
}