import { Component, HostListener, ElementRef, ViewChild } from '@angular/core';
import { SocialIcons } from '../social-icons/social-icons';

@Component({
  selector: 'app-social-sidebar',
  imports: [SocialIcons],
  templateUrl: './social-sidebar.html',
  styleUrl: './social-sidebar.scss',
})
export class SocialSidebar {

  @ViewChild('sidebarRef') sidebarRef!: ElementRef;
  sidebarOpacity = 1;

  @HostListener('window:scroll')
  onScroll() {
    const footer = document.querySelector('footer');
    if (!footer || !this.sidebarRef) return;

    const footerTop = footer.getBoundingClientRect().top;
    const sidebarBottom = this.sidebarRef.nativeElement.getBoundingClientRect().bottom;
    const fadeZone = 60; // píxeles de margen antes de tocar el footer

    const distance = footerTop - sidebarBottom;

    if (distance >= fadeZone) {
      this.sidebarOpacity = 1;
    } else if (distance <= 0) {
      this.sidebarOpacity = 0;
    } else {
      this.sidebarOpacity = distance / fadeZone;
    }
  }
}
