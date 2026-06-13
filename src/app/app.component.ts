import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavComponent } from './components/nav/nav.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { CertificationsComponent } from './components/certifications/certifications.component';
import { EducationComponent } from './components/education/education.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { ScrollService } from './services/scroll.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavComponent, HeroComponent, AboutComponent, SkillsComponent,
    ExperienceComponent, ProjectsComponent, CertificationsComponent,
    EducationComponent, ContactComponent, FooterComponent
  ],
  template: `
    <app-nav></app-nav>
    <app-hero></app-hero>
    <app-about></app-about>
    <app-skills></app-skills>
    <app-experience></app-experience>
    <app-projects></app-projects>
    <app-certifications></app-certifications>
    <app-education></app-education>
    <app-contact></app-contact>
    <app-footer></app-footer>
  `,
  styles: []
})
export class AppComponent implements OnInit {
  constructor(private scroll: ScrollService) {}
  ngOnInit(): void {
    setTimeout(() => {
      this.scroll.initReveal();
      this.scroll.initBarAnimation();
    }, 100);
  }
}
