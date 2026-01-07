
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormArray } from '@angular/forms';
import { StoreService } from '../services/store.service';
import { GeminiService } from '../services/gemini.service';

@Component({
  selector: 'app-create-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-4xl mx-auto p-4 md:p-6 pb-20">
      <div class="glass-card p-8 rounded-2xl bg-white dark:bg-transparent">
        <h2 class="text-3xl font-bold text-slate-900 dark:text-white mb-2 font-display">Craft Your Profile</h2>
        <p class="text-slate-500 dark:text-slate-400 mb-8">Enter your details. Our AI will handle the phrasing, structure, and optimization.</p>

        <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-8">
          
          <!-- Basics -->
          <section class="space-y-4">
             <h3 class="text-xl font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-2">Basic Info</h3>
             <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                 <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                 <input formControlName="fullName" 
                   class="w-full rounded-lg p-3 transition-colors"
                   [class.border-red-500]="isFieldInvalid('fullName')"
                   placeholder="John Doe">
                 @if (isFieldInvalid('fullName')) {
                   <p class="text-red-500 text-xs mt-1">Full Name is required.</p>
                 }
               </div>
               <div>
                 <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Target Job Role</label>
                 <input formControlName="targetRole" 
                   class="w-full rounded-lg p-3 transition-colors"
                   [class.border-red-500]="isFieldInvalid('targetRole')"
                   placeholder="Senior Frontend Engineer">
                 @if (isFieldInvalid('targetRole')) {
                   <p class="text-red-500 text-xs mt-1">Target Role is required.</p>
                 }
               </div>
             </div>
          </section>

          <!-- Skills -->
          <section class="space-y-4">
             <h3 class="text-xl font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-2">Skills</h3>
             <div>
               <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">List your top skills (comma separated)</label>
               <input formControlName="skills" 
                 class="w-full rounded-lg p-3 transition-colors"
                 [class.border-red-500]="isFieldInvalid('skills')"
                 placeholder="Angular, TypeScript, Tailwind, Node.js...">
               @if (isFieldInvalid('skills')) {
                   <p class="text-red-500 text-xs mt-1">Skills are required.</p>
               }
             </div>
          </section>

          <!-- Raw Data Dump -->
          <section class="space-y-4">
             <h3 class="text-xl font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-2">Experience & History</h3>
             <div>
               <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tell us about your experience, projects, and education in your own words.</label>
               <textarea formControlName="rawData" rows="8" 
                 class="w-full rounded-lg p-3 transition-colors"
                 [class.border-red-500]="isFieldInvalid('rawData')"
                 placeholder="I worked at Google as a Senior Engineer for 4 years building cloud infrastructure. Before that I was at a startup... I have a degree in CS from MIT..."></textarea>
               @if (isFieldInvalid('rawData')) {
                 <p class="text-red-500 text-xs mt-1">Please provide at least 20 characters of background info.</p>
               }
             </div>
          </section>

          <div class="flex justify-end gap-4 pt-6 border-t border-slate-200 dark:border-slate-700">
            <button type="button" (click)="store.setView('home')" class="px-6 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors font-medium">Cancel</button>
            <button type="submit" [disabled]="store.isGenerating()" 
               class="px-8 py-2 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 dark:hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg">
               @if(store.isGenerating()) { 
                  <span class="flex items-center gap-2">
                    <svg class="animate-spin h-4 w-4 text-white dark:text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </span>
               } @else { 
                  Generate Resume 
               }
            </button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class CreateFormComponent {
  store = inject(StoreService);
  gemini = inject(GeminiService);
  fb: FormBuilder = inject(FormBuilder);

  form = this.fb.group({
    fullName: ['', Validators.required],
    targetRole: ['', Validators.required],
    skills: ['', Validators.required],
    rawData: ['', [Validators.required, Validators.minLength(20)]]
  });

  isFieldInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    
    this.store.setLoading(true);
    const val = this.form.value;

    const inputData = {
      fullName: val.fullName,
      targetRole: val.targetRole,
      skills: val.skills?.split(',').map(s => s?.trim() || ''),
      rawBackgroundInfo: val.rawData
    };

    try {
      const result = await this.gemini.generateResume(inputData);
      this.store.setResume(result);
      
      const ats = await this.gemini.calculateAtsScore(result);
      this.store.setAtsResult(ats);
    } catch (e) {
      console.error(e);
      this.store.setError('Generation failed. Please try again.');
    } finally {
      this.store.setLoading(false);
    }
  }
}
