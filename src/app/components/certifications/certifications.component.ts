import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.component.html',
  styleUrls: ['./certifications.component.scss']
})
export class CertificationsComponent {
  certs = [
    { icon: '🎯', org: 'Udemy · .NET', name: '.NET Core MVC: The Complete Guide 2024', detail: 'E-commerce implementation with .NET 8 & ASP.NET MVC · 2024' },
    { icon: '🌐', org: 'FreeCodeCamp · Web', name: 'Responsive Web Design', detail: 'HTML5, CSS3, Flexbox, Grid, responsive design · 2024' },
    { icon: '⚡', org: 'FreeCodeCamp · JavaScript', name: 'JavaScript Algorithms and Data Structures', detail: 'Fundamentals, algorithms, problem-solving · 2024' }
  ];
}
