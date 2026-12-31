import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from './services/weather';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  cityInput = '';
  currentWeather: any = null;
  forecastList: any[] = [];
  errorMessage = '';

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.fetchWeather('Bhopal');
  }

  onSearch() {
    if (this.cityInput.trim()) {
      this.fetchWeather(this.cityInput.trim());
      this.cityInput = '';
    }
  }

  fetchWeather(city: string) {
    this.errorMessage = '';
    this.weatherService.getWeather(city).subscribe({
      next: (res: any) => {
        this.currentWeather = res.current;
        this.forecastList = res.forecast.list
          .filter((item: any) => item.dt_txt.includes('12:00:00'))
          .slice(0, 5);
      },
      error: () => {
        this.errorMessage = 'City not found or API key not active yet.';
      }
    });
  }

  getWeatherEmoji(iconCode: string): string {
    const iconMap: Record<string, string> = {
      '01d': '☀️', '01n': '🌙', '02d': '⛅', '02n': '☁️',
      '03d': '☁️', '03n': '☁️', '04d': '☁️', '04n': '☁️',
      '09d': '🌧️', '09n': '🌧️', '10d': '🌦️', '10n': '🌧️',
      '11d': '⛈️', '11n': '⛈️', '13d': '❄️', '13n': '❄️', '50d': '🌫️', '50n': '🌫️'
    };
    return iconMap[iconCode] || '🌤️';
  }
}
