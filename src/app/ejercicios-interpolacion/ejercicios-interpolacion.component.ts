import { Component } from '@angular/core';

@Component({
  selector: 'app-ejercicios-interpolacion',
  templateUrl: './ejercicios-interpolacion.component.html',
  styleUrls: ['./ejercicios-interpolacion.component.sass']
})
export class EjerciciosInterpolacionComponent {
  
    //Ej 1- Texto dinámico básico: Crea un componente que tenga una propiedad saludo con el valor "¡Hola, Angular!". 
    // Muestra esta propiedad en la plantilla utilizando interpolación.
    saludo: string = '¡Hola, Angular!';

    //Ej 2- Define dos propiedades numéricas, numero1 y numero2, en el componente.
    //Muestra en la plantilla la suma, resta, multiplicación y división de estos números usando interpolación.
    numero1: number = 10;
    numero2: number = 2;

    //Ej 3- Crea un método en el componente que retorne un mensaje personalizado como "Bienvenido a Angular". 
    // Usa interpolación para mostrar el mensaje en la plantilla.
    mensajePersonalizado(): string {
      return 'Bienvenido a Angular';
    }

}
