import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Conference } from '../../../core/models/conference';
import { ConferenceService } from '../../../core/services/conference';
import { ConferenceForm } from '../conference-form/conference-form';

/** Page d'ajout (/conferences/new) et de modification (/conferences/:id/edit). */
@Component({
  selector: 'app-conference-editor',
  imports: [ConferenceForm, RouterLink],
  templateUrl: './conference-editor.html',
  styleUrl: './conference-editor.css',
})
export class ConferenceEditor {
  private readonly conferenceService = inject(ConferenceService);
  private readonly router = inject(Router);

  /** Paramètre de route, absent à l'ajout. */
  readonly id = input<string>();

  readonly conference = computed(() =>
    this.conferenceService.conferences().find((c) => c.id === Number(this.id()))
  );
  readonly loaded = this.conferenceService.loaded;

  readonly saving = signal(false);
  readonly error = signal('');

  save(c: Conference): void {
    this.saving.set(true);
    this.error.set('');
    const request = this.id()
      ? this.conferenceService.updateConference(c.id, c)
      : this.conferenceService.addConference(c);

    request.subscribe({
      next: (saved) => this.router.navigate(['/conferences', saved.id]),
      error: () => {
        this.saving.set(false);
        this.error.set('Enregistrement impossible : vérifiez que le backend est démarré.');
      },
    });
  }
}
