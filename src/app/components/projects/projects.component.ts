import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  link?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      num: '01 — Featured',
      title: 'Banking Reconciliation System',
      desc: 'Automated manual reconciliation for high-volume banking data using file processing with ID-based mapping. Optimized stored procedures reduced data processing time by 40%.',
      tags: ['React', '.NET Core', 'Stored Procedures', 'CI/CD · IIS']
    },
    {
      num: '02 — Enterprise',
      title: 'Asset Management Module — ERP',
      desc: 'Built asset tracking and depreciation calculation module managing 150+ client accounts and 100,000+ asset records. Migrated from Angular/MVVM to React.',
      tags: ['Angular → React', 'C# / .NET', 'SQL']
    },
    {
      num: '03 — Migration',
      title: 'ERP System Modernization',
      desc: 'Led full system migration from .NET Framework to React + C#. Delivered 80+ reporting solutions and successfully onboarded 150+ enterprise customers post-launch.',
      tags: ['React', 'C#', 'MySQL', 'RDLC Reports']
    },
    {
      num: '04 — Freelance',
      title: 'Bun on Wheels',
      desc: 'End-to-end bakery delivery web app featuring product catalog, shopping cart, order management, and delivery tracking — built responsive and fast.',
      tags: ['React.js', 'TypeScript', 'Bootstrap'],
      link: 'https://bun-on-wheels.vercel.app'
    }
  ];
}
