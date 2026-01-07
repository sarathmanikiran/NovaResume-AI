import { Component, inject } from '@angular/core';
import { StoreService } from '../services/store.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="w-full bg-transparent sticky top-0 z-50 px-6 py-6 flex justify-between items-center no-print">
      <div class="flex items-center gap-2 cursor-pointer group" (click)="store.setView('home')">
        <div class="w-8 h-8 rounded-lg bg-brand-dark dark:bg-brand-gold flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
          <span class="text-white font-bold font-display">N</span>
        </div>
        <span class="text-xl font-bold font-display tracking-tight text-brand-dark dark:text-white group-hover:text-brand-blue transition-colors">NovaResume</span>
      </div>
      
      <div class="flex items-center gap-4 md:gap-8">
        <div class="hidden md:flex items-center gap-8">
          <button (click)="store.setView('home')" 
            class="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-dark dark:hover:text-white transition-colors"
            [class.text-brand-dark]="store.currentView() === 'home'"
            [class.dark:text-white]="store.currentView() === 'home'">
            Home
          </button>

          <button (click)="store.setView('about')" 
            class="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-dark dark:hover:text-white transition-colors"
            [class.text-brand-dark]="store.currentView() === 'about'"
            [class.dark:text-white]="store.currentView() === 'about'">
            About
          </button>

          @if (store.hasResume()) {
            <button (click)="store.setView('preview')" 
              class="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-dark dark:hover:text-white transition-colors"
              [class.text-brand-dark]="store.currentView() === 'preview'"
              [class.dark:text-white]="store.currentView() === 'preview'">
              Preview
            </button>
          }
          <button (click)="handlePremium()" class="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-dark dark:hover:text-white transition-colors">Templates</button>
        </div>

        <!-- Dark Mode Toggle -->
        <button (click)="store.toggleDarkMode()" class="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-400 hover:scale-110 transition-transform">
           @if (store.darkMode()) {
             <!-- Sun Icon -->
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
               <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
             </svg>
           } @else {
             <!-- Moon Icon -->
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
               <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
             </svg>
           }
        </button>
      </div>
      
    </nav>
  `
})
export class NavbarComponent {
  store = inject(StoreService);

  handlePremium() {
    this.store.showNotification('💎 Premium Feature: Coming Soon in v2.0!');
  }
}
