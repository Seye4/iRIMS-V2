import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HomeComponent } from './home/home.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { RotatingGlobeComponent } from './sections/rotating-globe/rotating-globe.component';


@NgModule({
  declarations: [
    HomeComponent,
    RotatingGlobeComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [HomeComponent]
})
export class AppModule { }
