import { Component } from '@angular/core';
import { SiteConfig } from '../../site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  name = SiteConfig.name;
}
