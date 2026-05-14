import { Component } from '@angular/core';
import { SocialIcons } from '../social-icons/social-icons';

@Component({
  selector: 'app-footer',
  imports: [SocialIcons],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer { }
