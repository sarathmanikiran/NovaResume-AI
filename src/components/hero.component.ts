import { Component, inject } from '@angular/core';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <div class="min-h-[85vh] flex flex-col items-center px-4 md:px-12 relative overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-100 dark:bg-indigo-900/10 rounded-full blur-[100px] -z-10 opacity-60"></div>

      <div class="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-10">
        
        <!-- Left: Text Content -->
        <div class="text-left space-y-8">
           <!-- Badge -->
           <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 border border-amber-200/60 dark:border-amber-700/50 mb-4 w-fit">
            <span class="w-1.5 h-1.5 rounded-full bg-brand-gold"></span>
            <span class="text-[10px] font-bold text-brand-gold tracking-widest uppercase">Gemini 2.5 Flash Powered</span>
          </div>

          <h1 class="text-6xl md:text-7xl lg:text-8xl font-display font-medium text-brand-dark dark:text-white leading-[0.95] tracking-tight">
            Forge Your Career <br />
            <span class="font-serif italic text-brand-gold">With Intelligence</span>
          </h1>

          <p class="text-lg text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed font-light">
            Create ATS-optimized resumes in seconds. Upgrade your existing CV or transform your LinkedIn profile into a world-class portfolio document.
          </p>
        </div>

        <!-- Right: Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
          
          <!-- Card 1: Create -->
          <div (click)="store.setView('create')" class="glass-card p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform group flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-lg bg-brand-dark text-white flex items-center justify-center mb-6 shadow-md">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-brand-dark dark:text-white mb-2 font-display">Create from Scratch</h3>
              <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Step-by-step AI wizard to build your professional profile from zero.</p>
            </div>
            <div class="mt-4 flex justify-end">
               <span class="text-brand-dark dark:text-white group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>

          <!-- Card 2: Magic Resume -->
          <div (click)="store.setView('magic')" class="glass-card p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform group flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-lg bg-brand-gold text-white flex items-center justify-center mb-6 shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-brand-dark dark:text-white mb-2 font-display">Magic Resume</h3>
              <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Describe yourself in a few sentences. AI generates the rest.</p>
            </div>
            <div class="mt-4 flex justify-end">
               <span class="text-brand-dark dark:text-white group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>

          <!-- Card 3: ATS Analyzer -->
          <div (click)="store.setView('analyze')" class="glass-card p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform group flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-lg bg-slate-800 text-white flex items-center justify-center mb-6 shadow-md">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-brand-dark dark:text-white mb-2 font-display">ATS Analyzer</h3>
              <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Upload your PDF resume. Check score and get improvement tips.</p>
            </div>
            <div class="mt-4 flex justify-end">
               <span class="text-brand-dark dark:text-white group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>

          <!-- Card 4: LinkedIn Import -->
          <div (click)="store.setView('linkedin')" class="glass-card p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform group flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-lg bg-[#0077b5] text-white flex items-center justify-center mb-6 shadow-md">
                 <svg class="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </div>
              <h3 class="text-xl font-bold text-brand-dark dark:text-white mb-2 font-display">LinkedIn Import</h3>
              <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Import structured data directly from your LinkedIn profile text.</p>
            </div>
            <div class="mt-4 flex justify-end">
               <span class="text-brand-dark dark:text-white group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  `
})
export class HeroComponent {
  store = inject(StoreService);
}
