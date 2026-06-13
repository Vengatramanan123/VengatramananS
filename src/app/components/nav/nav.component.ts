import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteConfig } from '../../site.config';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss']
})
export class NavComponent implements OnInit {
  activeSection = '';
  menuOpen = false;
  name = '';

  links = [
    { href: 'about', label: 'About' },
    { href: 'skills', label: 'Skills' },
    { href: 'experience', label: 'Experience' },
    { href: 'projects', label: 'Projects' },
    { href: 'contact', label: 'Contact' }
  ];

  ngOnInit(): void {
    this.name = SiteConfig.name;
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(s => {
      if (window.scrollY >= (s as HTMLElement).offsetTop - 200) {
        this.activeSection = s.id;
      }
    });
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    this.menuOpen = false;
  }
}
