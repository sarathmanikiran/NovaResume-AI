import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar.component';
import { HeroComponent } from './components/hero.component';
import { TextImporterComponent } from './components/text-importer.component';
import { CreateFormComponent } from './components/create-form.component';
import { ResumePreviewComponent } from './components/resume-preview.component';
import { AboutComponent } from './components/about.component';
import { StoreService } from './services/store.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    NavbarComponent, 
    HeroComponent, 
    TextImporterComponent,
    CreateFormComponent,
    ResumePreviewComponent,
    AboutComponent
  ],
  template: `
    <div class="min-h-screen relative font-sans">
      <app-navbar />

      <main class="relative z-10">
        @switch (store.currentView()) {
          @case('home') { <app-hero /> }
          @case('about') { <app-about /> }
          @case('create') { <app-create-form /> }
          @case('upgrade') { <app-text-importer /> }
          @case('magic') { <app-text-importer /> }
          @case('analyze') { <app-text-importer /> }
          @case('linkedin') { <app-text-importer /> }
          @case('preview') { <app-resume-preview /> }
        }
      </main>

      <!-- Error Toast -->
      @if (store.error()) {
        <div class="fixed bottom-6 right-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl shadow-xl animate-bounce z-50 flex items-center gap-3">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
             <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
           </svg>
           <strong class="font-bold">Error:</strong> {{ store.error() }}
           <button (click)="store.error.set(null)" class="ml-4 hover:text-red-900">&times;</button>
        </div>
      }

      <!-- Notification Toast -->
      @if (store.notification()) {
        <div class="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 text-white px-6 py-3 rounded-full shadow-2xl animate-pulse-slow z-50 flex items-center gap-2">
           <span class="w-2 h-2 rounded-full bg-brand-gold"></span>
           {{ store.notification() }}
        </div>
      }
    </div>
  `
})
export class AppComponent {
  store = inject(StoreService);

  constructor() {
    // Check URL for shared resume parameter
    const params = new URLSearchParams(window.location.search);
    const resumeCode = params.get('resume');

    if (resumeCode) {
      try {
        // Decode: Base64 -> URI Component -> JSON
        const json = decodeURIComponent(atob(resumeCode));
        const data = JSON.parse(json);

        // Slight delay to ensure app initialization
        setTimeout(() => {
          this.store.setResume(data);
          this.store.showNotification('🚀 Resume loaded from shared link!');
          
          // Clean URL (remove massive query param) without reloading
          window.history.replaceState({}, '', window.location.pathname);
        }, 100);

      } catch (error) {
        console.error('Failed to parse resume from URL:', error);
        this.store.setError('Invalid or expired resume link.');
      }
    }
  }
}
