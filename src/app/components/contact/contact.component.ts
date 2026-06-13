import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteConfig } from '../../site.config';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  cards = [
    { icon: '📧', label: 'Email', value: 'vengatramanan81@gmail.com', href: 'mailto:vengatramanan81@gmail.com' },
    { icon: '📱', label: 'Phone', value: '+91 90253 94068', href: 'tel:+919025394068' },
    { icon: '💼', label: 'GitHub', value: SiteConfig.githubUsername, href: `https://github.com/${SiteConfig.githubUsername}` }
  ];
}
