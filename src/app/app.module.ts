import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { NgApexchartsModule } from 'ng-apexcharts';
import { HomeComponent } from './home/home.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { RotatingGlobeComponent } from './sections/rotating-globe/rotating-globe.component';
import { HeroComponent } from './components/hero/hero.component';
import { DashboardComponent } from './components/dashboard/dashboard/dashboard.component';
import { ServicesComponent } from './components/services/services.component';
import { GuidanceComponent } from './components/guidance/guidance.component';




@NgModule({
  declarations: [
    HomeComponent,
    RotatingGlobeComponent,
    HeroComponent,
    DashboardComponent,
    ServicesComponent,
    GuidanceComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    NgApexchartsModule
  ],
  providers: [],
  bootstrap: [HomeComponent]
})
export class AppModule { }
