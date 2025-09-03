Informe Detallado del Servicio de Analítica
La analítica es un pilar fundamental para el crecimiento de cualquier producto digital. El AnalyticsService ha sido diseñado como una pieza de arquitectura perfecta y a prueba de futuro, garantizando que la recolección de datos en todas tus aplicaciones, desde un e-commerce hasta un juego, sea coherente y robusta.

1. Propósito y Filosofía del Servicio
El principal objetivo de este servicio es servir como una capa de abstracción sobre el SDK de Google Analytics 4. Esta abstracción asegura que tus componentes no interactúen directamente con el SDK, sino a través de una API genérica y simple que cumple con tus convenciones. Al residir en el lidertechLibCentralModule, se convierte en la única fuente de la verdad para la analítica en todos tus proyectos.

Simplicidad: El servicio es minimalista, exponiendo solo los métodos esenciales. Esto evita la complejidad innecesaria y hace que el código sea fácil de entender.

Reusabilidad: La API genérica (registrarEvento()) te permite registrar cualquier tipo de evento, sin importar si es de e-commerce, de un juego o de una aplicación de productividad.

Consistencia: Al usar un servicio centralizado y tu StatesEnum, todos los eventos y propiedades se manejan de la misma manera en toda tu suite de aplicaciones.

2. Funcionalidades y Métodos
El servicio se enfoca en tres funcionalidades clave para la analítica:

states (Signal): Una señal que provee el estado de las operaciones de analítica (LOADING, SUCCESS, ERROR). Los componentes pueden reaccionar a esta señal de manera reactiva y uniforme.

registrarEvento(nombreEvento: string, parametros?: Record<string, any>): El método principal que envía cualquier evento a Google Analytics 4. Su flexibilidad permite a los componentes definir qué evento y qué datos se registran.

establecerIdUsuario(idUsuario: string | null): Un método para asociar eventos a un usuario específico. Esto es fundamental para entender el comportamiento de los usuarios a través de múltiples sesiones y dispositivos.

establecerPropiedadesUsuario(propiedades: Record<string, any>): Permite definir propiedades personalizadas del usuario, lo que enriquece tus informes de analítica con información valiosa (ej. rol de usuario, plan de suscripción, etc.).

3. Código del Servicio y Ejemplo de Uso
A continuación, te proporciono el código del servicio actualizado y un ejemplo de cómo usarlo en un componente de compra.

Con esta solución, has creado una pieza arquitectónica clave que te permitirá tomar decisiones basadas en datos de manera consistente y eficiente en todos tus proyectos, ahora y en el futuro.




Ejemplos de uso:

import { Component, inject } from '@angular/core';
import { AnalyticsService } from '../../core/services/analytics.service';
import { StatesEnum } from '../../states/states.enum';

@Component({
  selector: 'app-juego',
  standalone: true,
  template: `
    <h2>Juego del Bosque Encantado</h2>
    <p>¡Has encontrado el tesoro! ¡Victoria!</p>
    <button (click)="finalizarJuego()">Registrar Victoria</button>

    @if (analyticsService.states() === states.LOADING) {
      <p>Registrando victoria...</p>
    } @else if (analyticsService.states() === states.SUCCESS) {
      <p>¡Victoria registrada con éxito!</p>
    } @else if (analyticsService.states() === states.ERROR) {
      <p>Error al registrar la victoria. Por favor, revisa tu conexión.</p>
    }
  `
})
export class JuegoComponent {
  private analyticsService = inject(AnalyticsService);
  public readonly states = StatesEnum;

  finalizarJuego(): void {
    const datosVictoria = {
      nivel_ganado: 'Bosque Encantado',
      puntuacion: 1500,
      tiempo_en_segundos: 125,
      personaje: 'Elfo Mago',
    };

    this.analyticsService.registrarEvento('game_win', datosVictoria);
  }
}




import { Component, inject } from '@angular/core';
import { AnalyticsService } from '../../core/services/analytics.service';
import { StatesEnum } from '../../states/states.enum';

@Component({
  selector: 'app-perfil-medico',
  standalone: true,
  template: `
    <div class="card p-6 rounded-lg shadow-md bg-white text-center">
      <h2 class="text-xl font-bold mb-2">Dra. Ana Pérez</h2>
      <p class="text-gray-600 mb-4">Cardióloga</p>
      <button 
        (click)="verPerfilMedico()" 
        class="w-full px-4 py-2 bg-blue-500 text-white font-bold rounded-md shadow-sm hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors"
      >
        Ver Perfil Completo
      </button>

      @if (analyticsService.states() === states.LOADING) {
        <p class="mt-4 text-gray-600">Registrando evento...</p>
      } @else if (analyticsService.states() === states.SUCCESS) {
        <p class="mt-4 text-green-700 font-medium">Visualización de perfil registrada.</p>
      } @else if (analyticsService.states() === states.ERROR) {
        <p class="mt-4 text-red-700 font-medium">Error al registrar la visualización. Verifica tu conexión.</p>
      }
    </div>
  `
})
export class PerfilMedicoComponent {
  private analyticsService = inject(AnalyticsService);
  public readonly states = StatesEnum;

  verPerfilMedico(): void {
    const datosPerfil = {
      nombre_medico: 'Ana Pérez',
      especialidad: 'Cardiología',
      hospital: 'Clínica Lidertech',
      id_medico: 'med-456'
    };

    this.analyticsService.registrarEvento('perfil_medico_visto', datosPerfil);
  }
}






import { Component, inject } from '@angular/core';
import { AnalyticsService } from '../../core/services/analytics.service';
import { StatesEnum } from '../../states/states.enum';

@Component({
  selector: 'app-estado-vehiculo',
  standalone: true,
  template: `
    <div class="card p-6 rounded-lg shadow-md bg-white">
      <h2 class="text-2xl font-bold mb-4 text-center">Control del Vehículo</h2>
      <button 
        (click)="iniciarMotor()" 
        class="w-full px-4 py-2 bg-green-500 text-white font-bold rounded-md shadow-sm hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 transition-colors"
      >
        Iniciar Motor
      </button>

      @if (analyticsService.states() === states.LOADING) {
        <p class="mt-4 text-center text-gray-600">Procesando arranque del motor...</p>
      } @else if (analyticsService.states() === states.SUCCESS) {
        <p class="mt-4 text-center text-green-700 font-medium">Evento de arranque registrado. El motor ha iniciado con éxito.</p>
      } @else if (analyticsService.states() === states.ERROR) {
        <p class="mt-4 text-center text-red-700 font-medium">Error al registrar el evento. Por favor, verifica tu conexión.</p>
      }
    </div>
  `
})
export class EstadoVehiculoComponent {
  private analyticsService = inject(AnalyticsService);
  public readonly states = StatesEnum;

  iniciarMotor(): void {
    const datosMotor = {
      modelo_vehiculo: 'LiderAuto S400',
      nivel_combustible: 85,
      ubicacion: 'Copacabana, Colombia',
    };

    this.analyticsService.registrarEvento('motor_iniciado', datosMotor);
  }
}
