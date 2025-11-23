import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EjerciciosInterpolacionComponent } from './ejercicios-interpolacion/ejercicios-interpolacion.component';

@NgModule({
  declarations: [
    AppComponent,
    EjerciciosInterpolacionComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
