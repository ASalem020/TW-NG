import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './nav.html'
})
export class NavbarComponent implements OnInit {
  isMenuOpen = false;
  textContent = 'Light';

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  private get rootEl(): HTMLElement { return document.documentElement; }

  private isDark(): boolean {
    return this.rootEl.classList.contains('dark');
  }

  private setDarkMode(on: boolean) {
    this.rootEl.classList.toggle('dark', on);
    localStorage.setItem('theme', on ? 'dark' : 'light');
    this.textContent = on ? 'Dark' : 'Light';
  }

  toggleTheme() {
    this.setDarkMode(!this.isDark());
  }

  ngOnInit(): void {
    // Initialize theme from storage or system preference
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const enableDark = saved ? saved === 'dark' : prefersDark;
    this.setDarkMode(enableDark);
  }
}
