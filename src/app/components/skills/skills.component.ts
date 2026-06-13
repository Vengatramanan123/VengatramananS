import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill { name: string; pct: number; }
interface SkillGroup { label: string; skills: Skill[]; }

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  groups: SkillGroup[] = [
    {
      label: 'Frontend',
      skills: [
        { name: 'React.js', pct: 90 },
        { name: 'Angular', pct: 85 },
        { name: 'JavaScript', pct: 85 },
        { name: 'HTML / CSS', pct: 90 }
      ]
    },
    {
      label: 'Backend',
      skills: [
        { name: 'C#', pct: 85 },
        { name: 'ASP.NET Core', pct: 80 },
        { name: 'ASP.NET MVC', pct: 80 },
        { name: 'REST APIs', pct: 85 }
      ]
    },
    {
      label: 'Database',
      skills: [
        { name: 'MySQL', pct: 90 },
        { name: 'PostgreSQL', pct: 80 },
        { name: 'Stored Procedures', pct: 85 }
      ]
    },
    {
      label: 'Tools & Platforms',
      skills: [
        { name: 'Git / GitHub', pct: 90 },
        { name: 'GitHub Actions', pct: 80 },
        { name: 'Postman', pct: 95 },
        { name: 'Power BI', pct: 75 }
      ]
    }
  ];
}
