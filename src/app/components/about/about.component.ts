import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteConfig } from '../../site.config';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  name = SiteConfig.name;
  highlights = [
    'ERP modernization & legacy migration (VB6 → Angular/.NET)',
    'High-performance APIs & stored procedure optimization',
    'CI/CD pipelines with GitHub Actions & IIS deployment',
    '80+ reporting solutions across RDLC, SAP & Excel'
  ];
}
