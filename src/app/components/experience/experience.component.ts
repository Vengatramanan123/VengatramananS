import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  role: string;
  company: string;
  date: string;
  bullets: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      role: 'Software Developer',
      company: 'Cameo Corporate Services, Chennai',
      date: 'Aug 2025 — Present',
      bullets: [
        'Enhanced backend logic and database operations for a system supporting 1,000+ companies.',
        'Modernized legacy systems by migrating VB6 applications to Angular and .NET.',
        'Implemented Stored Procedures for efficient data retrieval and improved query performance.',
        'Built CI/CD pipelines using Git, reducing manual deployment overhead significantly.',
        'Resolved production issues and support tickets, improving overall system reliability.'
      ]
    },
    {
      role: 'Full Stack Developer',
      company: 'Vcidex Solutions Private Limited, Chennai',
      date: 'Aug 2023 — Aug 2025',
      bullets: [
        'Led ERP modernization — migrated from .NET Framework to React + C#, onboarding 150+ customers.',
        'Managed high-volume operations: 2,000+ daily invoices and 100,000+ stock records.',
        'Developed 80+ reporting solutions across RDLC, SAP reports, and Excel exports via EPPlus.',
        'Automated data transfers to a Banking Reconciliation System, cutting manual processing by 15%.'
      ]
    }
  ];
}
