import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PasswordService } from '../../services/password-generator';

@Component({
  selector: 'app-password-generator',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './password-generator.html',
  styleUrl: './password-generator.scss'
})
export class PasswordGeneratorComponent {
  private fb = inject(NonNullableFormBuilder);
  private passwordService = inject(PasswordService);

  password = signal('');
  generationSource = signal('');
  loading = signal(false);
  copied = signal(false);

  form = this.fb.group({
    length: [12, [Validators.required, Validators.min(8), Validators.max(32)]],
    digits: [true],
    symbols: [true]
  });

  onGenerate() {
    const { length, digits, symbols } = this.form.getRawValue();
    this.loading.set(true);
    this.copied.set(false);

    const useApi = digits && symbols;
    const request$ = useApi 
      ? this.passwordService.generateViaApi(length) 
      : this.passwordService.generateLocal(length, digits, symbols);

    request$.subscribe({
      next: (pass) => {
        this.password.set(pass);
        this.generationSource.set(useApi 
          ? 'Generated via API Ninjas (Standard mode)' 
          : `Generated via Local Engine (Filtered mode: ${!digits ? 'No Digits ' : ''}${!symbols ? 'No Symbols' : ''})`);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      }
    });
  }

  async copyToClipboard() {
    if (!this.password()) return;
    await navigator.clipboard.writeText(this.password());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}