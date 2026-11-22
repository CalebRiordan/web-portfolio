
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl:  './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent {
  profiles: { [key: string]: string } = {
    linkedin: 'https://www.linkedin.com/in/caleb-riordan-1aa886227',
    github: 'https://github.com/CalebRiordan?tab=repositories',
  };

  navigateToWebsite(profile: string) {
    window.open(this.profiles[profile], '_blank');
  }
}
