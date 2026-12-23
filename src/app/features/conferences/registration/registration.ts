import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConferenceService } from '../../../core/services/conference';
import { BookingService } from '../../../core/services/booking';

@Component({
  selector: 'app-registration',
  imports: [FormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);

  readonly upcoming = this.conferenceService.upcoming;

  fullName = signal('');
  email = signal('');
  selectedConferenceId = signal<number | null>(null);
  feedback = signal('');

  readonly selectedConference = computed(() =>
    this.upcoming().find((c) => c.id === Number(this.selectedConferenceId()))
  );

  remaining(max: number, current: number): number {
    return max - current;
  }

  isBooked(id: number): boolean {
    return this.bookingService.isBooked(id);
  }

  submit(): void {
    const conf = this.selectedConference();
    if (!this.fullName().trim() || !this.email().trim() || !conf) {
      this.feedback.set('Veuillez remplir tous les champs et choisir une conférence.');
      return;
    }

    if (this.bookingService.isBooked(conf.id) || this.conferenceService.remaining(conf) === 0) {
      this.feedback.set('Inscription impossible : vous êtes déjà inscrit ou la conférence est complète.');
      return;
    }

    this.bookingService.book(conf).subscribe({
      next: () =>
        this.router.navigate(['/conferences/confirmation'], { queryParams: { conf: conf.id } }),
      error: () => this.feedback.set('Inscription impossible : le backend ne répond pas.'),
    });
  }
}
