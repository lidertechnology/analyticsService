import { Injectable, signal } from '@angular/core';
import { getAnalytics, logEvent, setUserId, setUserProperties } from 'firebase/analytics';
import { analytics } from '../../firebase/firebase-config';
import { StatesEnum } from '../../states/states.enum';

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  public readonly states = signal(StatesEnum.INACTIVE);

  registrarEvento(nombreEvento: string, parametros?: Record<string, any>): void {
    this.states.set(StatesEnum.LOADING);
    try {
      logEvent(analytics, nombreEvento, parametros);
      this.states.set(StatesEnum.SUCCESS);
    } catch (error) {
      this.states.set(StatesEnum.ERROR);
    }
  }

  establecerIdUsuario(idUsuario: string | null): void {
    this.states.set(StatesEnum.LOADING);
    try {
      setUserId(analytics, idUsuario);
      this.states.set(StatesEnum.SUCCESS);
    } catch (error) {
      this.states.set(StatesEnum.ERROR);
    }
  }

  establecerPropiedadesUsuario(propiedades: Record<string, any>): void {
    this.states.set(StatesEnum.LOADING);
    try {
      setUserProperties(analytics, propiedades);
      this.states.set(StatesEnum.SUCCESS);
    } catch (error) {
      this.states.set(StatesEnum.ERROR);
    }
  }
}
