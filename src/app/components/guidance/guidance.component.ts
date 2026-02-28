import { Component } from '@angular/core';

type CategoryIcon = 'bookOpen' | 'fileText' | 'calendar' | 'helpCircle';

type Category = {
  title: string;
  icon: CategoryIcon;
  count: number;
};

type PopularDoc = {
  title: string;
  format: 'PDF' | 'DOCX';
  size: string;
  updatedLabel: string; // e.g. "Updated Oct 2023"
};

@Component({
  selector: 'app-guidance',
  templateUrl: './guidance.component.html',
  styleUrls: ['./guidance.component.css'],
})
export class GuidanceComponent {
  categories: Category[] = [
    { title: 'Regulatory Guidelines', icon: 'bookOpen', count: 24 },
    { title: 'Dossier Templates', icon: 'fileText', count: 12 },
    { title: 'Fee Schedules', icon: 'calendar', count: 5 },
    { title: 'Help & FAQ', icon: 'helpCircle', count: 150 },
  ];

  popularDocs: PopularDoc[] = [
    { title: 'Quality Manual for Importers', format: 'PDF', size: '2.4 MB', updatedLabel: 'Updated Oct 2023' },
    { title: 'GMP Inspection Checklist v4.0', format: 'DOCX', size: '1.1 MB', updatedLabel: 'Updated Oct 2023' },
    { title: 'Marketing Authorization Fee Structure 2024', format: 'PDF', size: '450 KB', updatedLabel: 'Updated Oct 2023' },
    { title: 'Adverse Drug Reaction Reporting Guide', format: 'PDF', size: '3.2 MB', updatedLabel: 'Updated Oct 2023' },
  ];

  trackByIndex = (i: number) => i;

  // CTA handlers (wire to router/modal later)
  openVideoTutorials() {
    console.log('Open Video Tutorials');
  }

  openFirstTimeGuide() {
    console.log('Open First-Time User Guide');
  }

  openLibrary() {
    console.log('View All Library');
  }

  downloadDoc(doc: PopularDoc) {
    console.log('Download:', doc.title);
  }
}