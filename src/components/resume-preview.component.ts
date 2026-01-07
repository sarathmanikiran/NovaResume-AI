import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreService } from '../services/store.service';
import { GeminiService } from '../services/gemini.service';

@Component({
  selector: 'app-resume-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-7xl mx-auto p-4 md:p-6 lg:flex gap-8">
      
      <!-- Left: Tools & ATS -->
      <div class="w-full lg:w-1/3 space-y-6 no-print mb-8 lg:mb-0">
        
        <!-- Actions -->
        <div class="glass-card p-6 rounded-2xl flex flex-col gap-4">
          <button (click)="downloadPdf()" class="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg hover:shadow-xl group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-300">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Save as PDF
          </button>
          
          <button (click)="shareResume()" class="w-full py-3 bg-brand-gold text-white font-bold rounded-xl hover:bg-amber-600 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg hover:shadow-xl group">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-300">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
            </svg>
            Share Link
          </button>

          <button (click)="store.setView('home')" class="w-full py-3 bg-white text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] border border-slate-200 shadow-sm hover:shadow-md">
            Back to Home
          </button>
        </div>

        <!-- ATS Score Card -->
        @if (store.atsResult(); as ats) {
          <!-- RESULT STATE -->
          <div class="glass-card p-6 rounded-2xl border-t-4 animate-fade-in-up" 
            [class.border-t-green-500]="ats.score >= 80"
            [class.border-t-yellow-500]="ats.score >= 50 && ats.score < 80"
            [class.border-t-red-500]="ats.score < 50">
            
            <div class="flex justify-between items-start mb-4">
              <div>
                <h3 class="text-lg font-bold text-slate-800">ATS Score</h3>
                <p class="text-sm text-slate-500">Match Level: {{ ats.strengthLevel }}</p>
              </div>
              <div class="text-4xl font-bold font-display"
                [class.text-green-500]="ats.score >= 80"
                [class.text-yellow-500]="ats.score >= 50 && ats.score < 80"
                [class.text-red-500]="ats.score < 50">
                {{ ats.score }}
              </div>
            </div>

            <!-- Progress Bar -->
            <div class="w-full h-2 bg-slate-200 rounded-full mb-6 overflow-hidden">
              <div class="h-full rounded-full transition-all duration-1000 ease-out"
                   [style.width.%]="ats.score"
                   [class.bg-green-500]="ats.score >= 80"
                   [class.bg-yellow-500]="ats.score >= 50 && ats.score < 80"
                   [class.bg-red-500]="ats.score < 50"></div>
            </div>

            <div class="space-y-4">
              <!-- Summary Analysis -->
              <div>
                <h4 class="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">Analysis</h4>
                <p class="text-sm text-slate-600 leading-relaxed">{{ ats.summaryFeedback }}</p>
              </div>
              
              <!-- Suggestions List (New) -->
              @if (ats.suggestions.length > 0) {
                <div>
                   <h4 class="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">Key Improvements</h4>
                   <ul class="space-y-2">
                     @for (suggestion of ats.suggestions; track suggestion) {
                       <li class="flex gap-2 text-xs md:text-sm text-slate-700 bg-white p-3 rounded-lg border border-slate-100 shadow-sm animate-fade-in" [style.animation-delay]="($index * 100) + 'ms'">
                         <span class="text-brand-gold shrink-0 mt-0.5">💡</span>
                         <span class="leading-snug">{{ suggestion }}</span>
                       </li>
                     }
                   </ul>
                </div>
              }

              <!-- Missing Keywords -->
              @if (ats.keywordsMissing.length > 0) {
                <div>
                  <h4 class="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">Missing Keywords</h4>
                  <div class="flex flex-wrap gap-2">
                    @for (kw of ats.keywordsMissing; track kw) {
                      <span class="px-2 py-1 bg-red-50 text-red-600 text-xs rounded border border-red-100 animate-fade-in" [style.animation-delay]="($index * 50) + 'ms'">{{ kw }}</span>
                    }
                  </div>
                </div>
              }
            </div>
          </div>
        } @else if (store.isGenerating()) {
           <!-- LOADING / SKELETON STATE -->
           <div class="glass-card p-6 rounded-2xl border-t-4 border-slate-100 animate-pulse">
              <!-- Header Skeleton -->
              <div class="flex justify-between items-start mb-6">
                 <div class="space-y-2">
                    <div class="h-4 w-24 bg-slate-200 rounded"></div>
                    <div class="h-3 w-32 bg-slate-100 rounded"></div>
                 </div>
                 <div class="h-10 w-16 bg-slate-200 rounded-lg"></div>
              </div>
              
              <!-- Progress Bar Skeleton -->
              <div class="w-full h-2 bg-slate-100 rounded-full mb-6 overflow-hidden">
                 <div class="h-full bg-slate-200 w-1/3"></div>
              </div>

              <!-- Content Skeletons -->
              <div class="space-y-4">
                 <div>
                    <div class="h-3 w-20 bg-slate-200 rounded mb-2"></div>
                    <div class="space-y-1">
                       <div class="h-3 w-full bg-slate-100 rounded"></div>
                       <div class="h-3 w-5/6 bg-slate-100 rounded"></div>
                       <div class="h-3 w-4/6 bg-slate-100 rounded"></div>
                    </div>
                 </div>
                 
                 <div class="pt-2">
                    <div class="h-3 w-24 bg-slate-200 rounded mb-3"></div>
                    <div class="flex flex-col gap-2">
                       <div class="h-10 w-full bg-slate-50 rounded border border-slate-100"></div>
                       <div class="h-10 w-full bg-slate-50 rounded border border-slate-100"></div>
                    </div>
                 </div>
              </div>
              
              <div class="mt-6 text-center">
                 <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-xs text-slate-500 font-medium">
                    <svg class="animate-spin h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    AI Analysis in Progress
                 </span>
              </div>
           </div>
        } @else {
           <!-- EMPTY STATE (e.g. Shared Link) -->
           <div class="glass-card p-6 rounded-2xl flex flex-col items-center justify-center min-h-[200px] animate-fade-in text-center">
              <div class="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 text-slate-500">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                </svg>
              </div>
              <h3 class="font-bold text-slate-800 mb-1">ATS Analysis Ready</h3>
              <p class="text-sm text-slate-500 mb-4 max-w-[200px]">Run a deep-dive AI check on this resume's effectiveness.</p>
              <button (click)="triggerAtsAnalysis()" class="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm">
                Analyze Resume
              </button>
           </div>
        }

      </div>

      <!-- Right: Resume Document (Printable) -->
      <div class="w-full lg:w-2/3 animate-fade-in flex justify-center bg-slate-200/50 p-4 rounded-xl">
        <!-- A4 Container: 210mm width. Min-height A4. -->
        <div id="resume-document" class="bg-white text-slate-900 shadow-2xl p-8 md:p-12 print-area w-full max-w-[210mm] min-h-[297mm]">
          @if (store.resumeData(); as data) {
            <!-- Header -->
            <header class="border-b-2 border-slate-900 pb-6 mb-8">
              <h1 class="text-4xl font-bold text-slate-900 uppercase tracking-tight mb-2 font-display">{{ data.fullName }}</h1>
              <h2 class="text-xl text-slate-600 font-medium mb-4">{{ data.targetRole }}</h2>
              
              <div class="flex flex-wrap gap-4 text-sm text-slate-600">
                @if (data.contact.email) { 
                  <span class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                    {{ data.contact.email }}
                  </span> 
                }
                @if (data.contact.phone) { 
                  <span class="flex items-center gap-1">
                     <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                     {{ data.contact.phone }}
                  </span> 
                }
                @if (data.contact.location) { 
                   <span class="flex items-center gap-1">
                     <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                     {{ data.contact.location }}
                   </span> 
                }
                @if (data.contact.linkedin) { 
                   <span class="flex items-center gap-1">
                     <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                     {{ data.contact.linkedin }}
                   </span> 
                }
              </div>
            </header>

            <!-- Summary -->
            <section class="mb-8">
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 border-b border-gray-200 pb-1">Professional Summary</h3>
              <p class="text-slate-800 leading-relaxed text-sm text-justify">
                {{ data.summary }}
              </p>
            </section>

            <!-- Skills -->
            <section class="mb-8">
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 border-b border-gray-200 pb-1">Core Competencies</h3>
              <div class="flex flex-wrap gap-x-6 gap-y-2">
                @for (skill of data.skills; track skill) {
                  <span class="text-slate-800 text-sm font-medium">• {{ skill }}</span>
                }
              </div>
            </section>

            <!-- Experience -->
            <section class="mb-8">
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-gray-200 pb-1">Professional Experience</h3>
              
              <div class="space-y-6">
                @for (job of data.experience; track job) {
                  <div class="job-entry break-inside-avoid">
                    <div class="flex justify-between items-baseline mb-1">
                      <h4 class="font-bold text-slate-900 text-lg">{{ job.company }}</h4>
                      <span class="text-sm text-slate-500 font-medium">{{ job.duration }}</span>
                    </div>
                    <div class="text-slate-700 font-medium italic mb-2">{{ job.role }}</div>
                    <ul class="list-disc list-outside ml-4 space-y-1">
                      @for (bullet of job.bullets; track bullet) {
                        <li class="text-sm text-slate-800 pl-1 leading-snug">{{ bullet }}</li>
                      }
                    </ul>
                  </div>
                }
              </div>
            </section>

             <!-- Projects -->
             @if (data.projects && data.projects.length > 0) {
              <section class="mb-8">
                <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-gray-200 pb-1">Key Projects</h3>
                <div class="space-y-4">
                  @for (project of data.projects; track project) {
                    <div class="project-entry break-inside-avoid">
                      <div class="flex items-center gap-2 mb-1">
                        <h4 class="font-bold text-slate-900">{{ project.name }}</h4>
                        <span class="text-xs text-slate-500 px-2 py-0.5 bg-gray-100 rounded-full">
                           {{ project.techStack.join(', ') }}
                        </span>
                      </div>
                      <p class="text-sm text-slate-800 leading-snug">{{ project.description }}</p>
                    </div>
                  }
                </div>
              </section>
             }

            <!-- Education -->
            <section>
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-gray-200 pb-1">Education</h3>
              <div class="space-y-3">
                @for (edu of data.education; track edu) {
                  <div class="flex justify-between items-baseline break-inside-avoid">
                    <div>
                      <h4 class="font-bold text-slate-900">{{ edu.institution }}</h4>
                      <div class="text-sm text-slate-700">{{ edu.degree }}</div>
                    </div>
                    <span class="text-sm text-slate-500">{{ edu.year }}</span>
                  </div>
                }
              </div>
            </section>
          }
        </div>
      </div>
    </div>
  `
})
export class ResumePreviewComponent {
  store = inject(StoreService);
  gemini = inject(GeminiService);

  downloadPdf() {
    // 1. Rename document for correct PDF filename
    const originalTitle = document.title;
    const resumeData = this.store.resumeData();
    
    if (resumeData) {
      // Create filename friendly string (e.g. "John_Doe_Resume")
      const safeName = resumeData.fullName.replace(/[^a-zA-Z0-9]/g, '_');
      document.title = `${safeName}_Resume`;
    }

    this.store.showNotification('📄 Preparing PDF... Please select "Save as PDF".');
    
    // 2. Wait for fonts to load to ensure custom fonts are embedded
    document.fonts.ready.then(() => {
        // 3. Small delay to ensure render cycle completes
        setTimeout(() => {
          window.print();
          
          // 4. Restore title
          setTimeout(() => {
            document.title = originalTitle;
          }, 2000);
        }, 500);
    });
  }

  shareResume() {
    const data = this.store.resumeData();
    if (!data) return;

    // Serialize and Encode for URL
    // We use btoa(encodeURIComponent) to handle UTF-8 characters properly in Base64
    const json = JSON.stringify(data);
    const encoded = btoa(encodeURIComponent(json));
    const url = `${window.location.origin}${window.location.pathname}?resume=${encoded}`;

    if (navigator.share) {
      navigator.share({
        title: `${data.fullName} - Resume`,
        text: 'Check out my AI-generated resume!',
        url: url
      }).catch(err => console.log('Share dismissed', err));
    } else {
      navigator.clipboard.writeText(url).then(() => {
        this.store.showNotification('🔗 Public link copied to clipboard!');
      }).catch(() => {
        this.store.setError('Failed to copy link.');
      });
    }
  }

  triggerAtsAnalysis() {
    const data = this.store.resumeData();
    if (!data) return;
    
    this.store.setLoading(true);
    this.gemini.calculateAtsScore(data)
      .then(res => this.store.setAtsResult(res))
      .catch(err => this.store.setError('Analysis failed'))
      .finally(() => this.store.setLoading(false));
  }
}
