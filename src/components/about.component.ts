import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen pt-10 pb-20 px-4 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      <!-- Hero Section -->
      <div class="text-center mb-20 relative">
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/10 dark:bg-brand-gold/5 rounded-full blur-[100px] -z-10"></div>
        
        <h1 class="text-5xl md:text-7xl font-display font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
          Redefining <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-500">Career Potential</span>
        </h1>
        <p class="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          NovaResume AI isn't just a document builder. It's an intelligent career architect designed to bridge the gap between human talent and algorithmic hiring systems.
        </p>
      </div>

      <!-- Mission Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        <!-- Card 1 -->
        <div class="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
          <div class="w-12 h-12 bg-slate-900 dark:bg-white rounded-xl flex items-center justify-center mb-6 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6 text-white dark:text-slate-900">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3 font-display">The Mission</h3>
          <p class="text-slate-500 dark:text-slate-400 leading-relaxed">
            To democratize access to elite career tools. We believe everyone deserves a resume that stands out, regardless of their writing skills.
          </p>
        </div>

        <!-- Card 2 -->
        <div class="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
          <div class="w-12 h-12 bg-brand-gold rounded-xl flex items-center justify-center mb-6 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6 text-white">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3 font-display">ATS Domination</h3>
          <p class="text-slate-500 dark:text-slate-400 leading-relaxed">
            Applicant Tracking Systems reject 75% of resumes. We reverse-engineered the logic to ensure your profile gets seen by humans.
          </p>
        </div>

        <!-- Card 3 -->
        <div class="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
          <div class="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6 text-white">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m-15.686 0A8.959 8.959 0 013 12c0-.778.099-1.533.284-2.253m0 0A11.953 11.953 0 0112 10.5c2.998 0 5.74-1.1 7.843-2.918c.002-.001.003-.001.005-.002" />
            </svg>
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3 font-display">Global Standard</h3>
          <p class="text-slate-500 dark:text-slate-400 leading-relaxed">
            Optimized for global markets. Whether you are applying in Silicon Valley, London, or Tokyo, our templates adapt to professional norms.
          </p>
        </div>
      </div>

      <!-- Tech Stack / Model Section -->
      <div class="mb-24 flex flex-col md:flex-row items-center gap-12">
        <div class="w-full md:w-1/2">
           <h2 class="text-3xl font-bold text-slate-900 dark:text-white mb-4 font-display">Powered by <br/> <span class="text-brand-gold">Gemini 2.5 Flash</span></h2>
           <p class="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
             We leverage the latest breakthrough in multimodal AI from Google. Gemini 2.5 Flash provides reasoning capabilities far beyond simple text generation. It understands context, industry nuances, and the subtle psychology of recruitment.
           </p>
           <ul class="space-y-3">
             <li class="flex items-center gap-3 text-slate-700 dark:text-slate-300">
               <span class="w-2 h-2 bg-green-500 rounded-full"></span>
               <span>1M+ Token Context Window</span>
             </li>
             <li class="flex items-center gap-3 text-slate-700 dark:text-slate-300">
               <span class="w-2 h-2 bg-green-500 rounded-full"></span>
               <span>Sub-second Latency Generation</span>
             </li>
             <li class="flex items-center gap-3 text-slate-700 dark:text-slate-300">
               <span class="w-2 h-2 bg-green-500 rounded-full"></span>
               <span>Advanced Reasoning & Logic</span>
             </li>
           </ul>
        </div>
        <div class="w-full md:w-1/2">
          <div class="glass-card p-2 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 border border-slate-300 dark:border-slate-700 transform rotate-2 hover:rotate-0 transition-all duration-500">
            <div class="bg-black rounded-xl overflow-hidden relative aspect-video flex items-center justify-center group">
               <div class="absolute inset-0 bg-[url('https://picsum.photos/800/600?grayscale&blur=2')] opacity-20 bg-cover bg-center"></div>
               <div class="relative z-10 text-center">
                 <div class="text-6xl font-bold text-white mb-2 tracking-widest font-display">AI</div>
                 <div class="text-sm text-brand-gold uppercase tracking-[0.3em]">Processing Core</div>
               </div>
               <!-- Animated scanline -->
               <div class="absolute inset-0 bg-gradient-to-b from-transparent via-brand-gold/10 to-transparent w-full h-[20%] animate-blob opacity-30"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Team Section -->
      <div class="text-center">
        <h2 class="text-3xl font-bold text-slate-900 dark:text-white mb-12 font-display">Built by The Nova Collective</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
           <!-- Team Member 1 -->
           <div class="group">
             <div class="w-32 h-32 mx-auto rounded-full bg-slate-200 dark:bg-slate-800 mb-4 overflow-hidden border-2 border-transparent group-hover:border-brand-gold transition-all relative">
                <img src="https://picsum.photos/seed/alex/200/200" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="Team Member">
             </div>
             <h4 class="text-lg font-bold text-slate-900 dark:text-white">Alex Chen</h4>
             <p class="text-sm text-brand-gold font-medium mb-2">Lead AI Engineer</p>
             <p class="text-sm text-slate-500 dark:text-slate-400">Former Google Brain researcher obsessed with LLM optimization.</p>
           </div>

           <!-- Team Member 2 -->
           <div class="group">
             <div class="w-32 h-32 mx-auto rounded-full bg-slate-200 dark:bg-slate-800 mb-4 overflow-hidden border-2 border-transparent group-hover:border-brand-gold transition-all relative">
                <img src="https://picsum.photos/seed/sarah/200/200" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="Team Member">
             </div>
             <h4 class="text-lg font-bold text-slate-900 dark:text-white">Sarah Jenkins</h4>
             <p class="text-sm text-brand-gold font-medium mb-2">Product Designer</p>
             <p class="text-sm text-slate-500 dark:text-slate-400">Award-winning UX specialist focusing on human-AI interaction.</p>
           </div>

           <!-- Team Member 3 -->
           <div class="group">
             <div class="w-32 h-32 mx-auto rounded-full bg-slate-200 dark:bg-slate-800 mb-4 overflow-hidden border-2 border-transparent group-hover:border-brand-gold transition-all relative">
                <img src="https://picsum.photos/seed/marcus/200/200" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="Team Member">
             </div>
             <h4 class="text-lg font-bold text-slate-900 dark:text-white">Marcus O'Neil</h4>
             <p class="text-sm text-brand-gold font-medium mb-2">Career Strategist</p>
             <p class="text-sm text-slate-500 dark:text-slate-400">20+ years in executive recruiting for Fortune 500 companies.</p>
           </div>
        </div>
      </div>

      <div class="mt-20 text-center">
        <button (click)="store.setView('create')" class="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-full hover:scale-105 transition-transform shadow-xl">
          Start Building Now
        </button>
      </div>

    </div>
  `
})
export class AboutComponent {
  store = inject(StoreService);
}
