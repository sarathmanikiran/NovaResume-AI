import { Injectable, signal, computed } from '@angular/core';
import { ResumeData, AtsResult, AppView } from './types';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  // State Signals
  readonly currentView = signal<AppView>('home');
  readonly resumeData = signal<ResumeData | null>(null);
  readonly atsResult = signal<AtsResult | null>(null);
  readonly isGenerating = signal<boolean>(false);
  readonly error = signal<string | null>(null);
  readonly notification = signal<string | null>(null);
  readonly darkMode = signal<boolean>(false);

  // Computed
  readonly hasResume = computed(() => !!this.resumeData());

  constructor() {
    // Initialize Theme
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      this.darkMode.set(true);
      document.documentElement.classList.add('dark');
    }
  }

  // Actions
  setView(view: AppView) {
    this.currentView.set(view);
    this.error.set(null);
  }

  setResume(data: ResumeData) {
    this.resumeData.set(data);
    this.atsResult.set(null); // Reset ATS result to trigger loading/empty state for new resume
    this.setView('preview');
  }

  setAtsResult(result: AtsResult) {
    this.atsResult.set(result);
  }

  setLoading(loading: boolean) {
    this.isGenerating.set(loading);
  }

  setError(msg: string) {
    this.error.set(msg);
    this.isGenerating.set(false);
  }

  showNotification(msg: string) {
    this.notification.set(msg);
    setTimeout(() => {
      this.notification.set(null);
    }, 3000);
  }

  toggleDarkMode() {
    this.darkMode.update(v => !v);
    if (this.darkMode()) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }
}
