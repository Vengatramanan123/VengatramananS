import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  selfLearning = [
    'React.js, Angular, Bootstrap',
    'ASP.NET Core, Node.js, MVC',
    'Azure cloud services & deployment',
    'PostgreSQL & database optimization'
  ];
}
