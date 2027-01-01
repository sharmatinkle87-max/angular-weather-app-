import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentUnit: 'C' | 'F' = 'C';
  searchQuery: string = '';
  errorMessage: string = '';

  sampleWeather = {
    city: 'Bhopal',
    current: {
      temp: 28,
      condition: 'sunny',
      humidity: 45,
      windSpeed: 12
    },
    daily: [
      { date: '2027-01-01', minTemp: 14, maxTemp: 28, condition: 'sunny' },
      { date: '2027-01-02', minTemp: 15, maxTemp: 27, condition: 'cloudy' },
      { date: '2027-01-03', minTemp: 13, maxTemp: 24, condition: 'rain' },
      { date: '2027-01-04', minTemp: 12, maxTemp: 25, condition: 'sunny' },
      { date: '2027-01-05', minTemp: 14, maxTemp: 26, condition: 'cloudy' },
      { date: '2027-01-06', minTemp: 15, maxTemp: 29, condition: 'sunny' },
      { date: '2027-01-07', minTemp: 16, maxTemp: 28, condition: 'sunny' }
    ]
  };

  toFahrenheit(c: number): number {
    return (c * 9) / 5 + 32;
  }

  formatTemp(c: number): string {
    const temp = this.currentUnit === 'C' ? c : this.toFahrenheit(c);
    return `${Math.round(temp)}°${this.currentUnit}`;
  }

  getWeatherEmoji(condition: string): string {
    const map: Record<string, string> = {
      sunny: '☀️',
      cloudy: '☁️',
      rain: '🌧️'
    };
    return map[condition.toLowerCase()] || '🌤️';
  }

  getDayName(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-IN', { weekday: 'short' });
  }

  getBackgroundColor(): string {
    const colors: Record<string, string> = {
      sunny: '#FFE57F',
      cloudy: '#CFD8DC',
      rain: '#90CAF9'
    };
    return colors[this.sampleWeather.current.condition.toLowerCase()] || '#F5F5F5';
  }

  toggleUnit(): void {
    this.currentUnit = this.currentUnit === 'C' ? 'F' : 'C';
  }

  onSearch(): void {
    const typedCity = this.searchQuery.trim();
    if (!typedCity) {
      this.errorMessage = 'Please enter a city name before searching.';
      return;
    }
    this.errorMessage = '';
    this.sampleWeather.city = typedCity;
    this.searchQuery = '';
  }
}
