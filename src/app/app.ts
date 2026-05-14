import { Component, signal, OnInit } from '@angular/core';
import AOS from 'aos';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { SocialSidebar } from './components/social-sidebar/social-sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, SocialSidebar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portafolio');

  ngOnInit() {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 100
    });
  }
}
