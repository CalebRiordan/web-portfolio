import { Component, ChangeDetectionStrategy } from '@angular/core';

import { FooterComponent } from '@app/layouts/footer/footer.component';
import { NavbarComponent } from '@app/layouts/navbar/navbar.component';
import { AboutMeComponent } from '@app/layouts/about-me/about-me.component';
import { ProjectsComponent } from '@app/layouts/projects/projects.component';
import { ContactMeComponent } from '@app/layouts/contact-me/contact-me.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    FooterComponent,
    ContactMeComponent,
    NavbarComponent,
    AboutMeComponent,
    ProjectsComponent
],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {}
