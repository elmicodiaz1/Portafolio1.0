import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { TechSkills } from '../tech-sckills/tech-sckills';
import { Projects } from '../projects/projects';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  imports: [Hero, TechSkills, Projects, Footer],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home { }
