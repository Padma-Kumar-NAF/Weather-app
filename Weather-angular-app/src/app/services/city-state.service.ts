import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { DisplayOutputModel } from '../Models/weather-display.model';

@Injectable({
  providedIn: 'root',
})
export class CityStateService {
  private citySource = new BehaviorSubject<string>('');

  public $city = this.citySource.asObservable();

  setCity(city: string) {
    this.citySource.next(city);
  }

  private weatherSource = new BehaviorSubject<DisplayOutputModel>(new DisplayOutputModel());

  public $weather = this.weatherSource.asObservable();

  setWeather(data: DisplayOutputModel) {
    this.weatherSource.next(data);
  }
}
