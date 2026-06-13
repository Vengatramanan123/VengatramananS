import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteConfig } from '../../site.config';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  name = SiteConfig.name;
  tags = ['React.js', 'Angular', 'C# / ASP.NET Core', 'MySQL · PostgreSQL', 'CI/CD'];

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
