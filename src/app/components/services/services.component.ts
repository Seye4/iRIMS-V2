import { Component } from '@angular/core';
import { REGULATORY_SERVICES } from 'src/app/shared/constants';
import { ServiceCard, ServiceIcon } from 'src/app/shared/types';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
})
export class ServicesComponent {
  services: ServiceCard[] = REGULATORY_SERVICES;

  // Optional: hook for CTA
  startProcess(service: ServiceCard) {
    // route, open modal, or scroll to a process section
    console.log('Start process:', service.title);
  }

  trackByIndex = (index: number) => index;

  // Helps template type narrowing
  isIcon(icon: ServiceIcon, target: ServiceIcon) {
    return icon === target;
  }
}