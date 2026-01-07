import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { StoreService } from '../services/store.service';
import { GeminiService } from '../services/gemini.service';

declare var pdfjsLib: any;

@Component({
  selector: 'app-text-importer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-4xl mx-auto p-6">
      <div class="glass-card p-8 rounded-2xl bg-white dark:bg-transparent">
        <h2 class="text-3xl font-bold text-slate-900 dark:text-white mb-2 font-display">{{ title() }}</h2>
        <p class="text-slate-500 dark:text-slate-400 mb-6">{{ description() }}</p>

        <!-- File Upload Area (Analyze & Upgrade Views) -->
        @if (showFileUpload()) {
          <div class="mb-8 animate-fade-in">
            <div class="group relative border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center hover:border-brand-dark dark:hover:border-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer overflow-hidden">
              
              <!-- Hidden Input -->
              <input type="file" (change)="onFileSelected($event)" accept=".pdf,.txt" class="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer">
              
              <!-- Content -->
              <div class="flex flex-col items-center gap-3 pointer-events-none transition-transform group-hover:scale-105 duration-300">
                <div class="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center group-hover:bg-white dark:group-hover:bg-slate-600 group-hover:shadow-md transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-slate-500 dark:text-slate-300 group-hover:text-brand-dark dark:group-hover:text-white">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                  </svg>
                </div>
                <div>
                  <p class="text-base font-bold text-slate-700 dark:text-slate-200">Upload Resume (PDF/TXT)</p>
                  <p class="text-sm text-slate-500 dark:text-slate-400">We'll automatically extract the content</p>
                </div>
              </div>

              <!-- Success State -->
              @if (fileName()) {
                <div class="absolute inset-0 bg-green-50/95 dark:bg-green-900/90 flex flex-col items-center justify-center z-20 animate-fade-in">
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-10 h-10 text-green-600 dark:text-green-400 mb-2">
                    <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clip-rule="evenodd" />
                  </svg>
                  <p class="font-bold text-green-800 dark:text-green-200">{{ fileName() }}</p>
                  <p class="text-xs text-green-600 dark:text-green-300">File loaded successfully</p>
                </div>
              }
            </div>
          </div>
          
          <div class="flex items-center gap-4 mb-6">
             <div class="h-px bg-slate-200 dark:bg-slate-700 flex-1"></div>
             <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Or Paste Text</span>
             <div class="h-px bg-slate-200 dark:bg-slate-700 flex-1"></div>
          </div>
        }

        <form [formGroup]="form" (ngSubmit)="process()">
          <div class="mb-6 relative">
             <textarea 
              formControlName="content"
              rows="12"
              class="w-full rounded-xl p-4 transition-colors font-mono text-sm resize-none focus:shadow-md"
              [class.border-red-500]="isFieldInvalid('content')"
              [placeholder]="placeholder()"></textarea>
             
             <!-- Character Count / Helper -->
             <div class="absolute bottom-4 right-4 text-xs text-slate-400 pointer-events-none">
               {{ form.get('content')?.value?.length || 0 }} chars
             </div>
             
             @if (isFieldInvalid('content')) {
               <p class="text-red-500 text-xs mt-2 font-medium">Please provide content to proceed.</p>
             }
          </div>

          <!-- Buttons -->
          <div class="flex justify-between items-center pt-2">
            <button type="button" (click)="store.setView('home')" class="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors font-medium px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              Cancel
            </button>
            <button type="submit" 
              [disabled]="store.isGenerating() || form.invalid"
              class="px-8 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl font-bold font-display hover:bg-slate-800 dark:hover:bg-slate-200 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transform active:scale-95">
              @if (store.isGenerating()) {
                <svg class="animate-spin h-5 w-5 text-white dark:text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              } @else {
                <span>{{ actionButtonText() }}</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                </svg>
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class TextImporterComponent {
  store = inject(StoreService);
  gemini = inject(GeminiService);
  private fb: FormBuilder = inject(FormBuilder);
  
  fileName = signal<string | null>(null);

  form = this.fb.group({
    content: ['', [Validators.required, Validators.minLength(20)]]
  });

  // Determine if file upload should be shown
  showFileUpload = computed(() => {
    const view = this.store.currentView();
    // Allow upload for ATS Analyze and Upgrade Resume flows
    return view === 'analyze' || view === 'upgrade';
  });

  title = computed(() => {
    switch(this.store.currentView()) {
      case 'upgrade': return 'Upgrade Existing Resume';
      case 'magic': return 'Magic Resume Generator';
      case 'analyze': return 'ATS Resume Analyzer';
      default: return 'Import from LinkedIn';
    }
  });
  
  description = computed(() => {
    switch(this.store.currentView()) {
      case 'upgrade': return 'Upload your PDF resume or paste text. AI will rewrite bullets and optimize format.';
      case 'magic': return 'Describe yourself naturally. e.g., "I am a marketing manager with 8 years exp in SaaS..."';
      case 'analyze': return 'Upload your resume PDF or paste text to see if it is ATS friendly.';
      default: return 'Copy all text from your LinkedIn profile (Ctrl+A, Ctrl+C) and paste it here.';
    }
  });

  placeholder = computed(() => {
    switch(this.store.currentView()) {
      case 'upgrade': return 'Paste resume content here...';
      case 'magic': return 'e.g. "I am a Senior Java Developer with 5 years experience at Google. I know Spring Boot, AWS, and have a CS degree..."';
      case 'analyze': return 'Paste resume text here or upload PDF above...';
      default: return 'Paste LinkedIn profile text here...';
    }
  });

  actionButtonText = computed(() => {
    switch(this.store.currentView()) {
      case 'analyze': return 'Analyze Resume';
      default: return 'Generate Intelligence';
    }
  });

  isFieldInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  async onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.fileName.set(file.name);
    this.store.setLoading(true);

    try {
      let text = '';
      if (file.type === 'application/pdf') {
        text = await this.readPdf(file);
      } else {
        text = await file.text();
      }
      
      this.form.patchValue({ content: text });
      this.form.markAsDirty();
    } catch (err) {
      console.error(err);
      this.store.setError('Could not read file. Please try again or paste text.');
    } finally {
      this.store.setLoading(false);
    }
  }

  async readPdf(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map((item: any) => item.str).join(' ');
      fullText += pageText + '\n';
    }
    return fullText;
  }

  async process() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.store.setLoading(true);
    const content = this.form.get('content')?.value!;
    const view = this.store.currentView();

    try {
      let result;
      if (view === 'upgrade') {
        result = await this.gemini.upgradeResume(content);
      } else if (view === 'magic') {
        result = await this.gemini.generateResumeFromPrompt(content);
      } else if (view === 'analyze') {
        // For analyzer, we first extract data then score it
        result = await this.gemini.extractDataFromText(content);
      } else {
        // Linkedin or default extraction
        result = await this.gemini.extractDataFromText(content);
      }

      this.store.setResume(result);
      
      // Auto trigger ATS check
      const ats = await this.gemini.calculateAtsScore(result);
      this.store.setAtsResult(ats);

    } catch (err) {
      console.error(err);
      this.store.setError('Failed to process. Please try again.');
    } finally {
      this.store.setLoading(false);
    }
  }
}
