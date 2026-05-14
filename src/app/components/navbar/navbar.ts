import { Component, signal } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {

  constructor() {

    document.body.classList.add('dark-theme');
  }

  isDarkMode = signal(true);

  toggleTheme() {
    this.isDarkMode.update(mode => !mode);

    if (this.isDarkMode()) {
      document.body.style.colorScheme = 'dark';
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.style.colorScheme = 'light';
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }

  }

  scrollTo(sectionId: string) {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
