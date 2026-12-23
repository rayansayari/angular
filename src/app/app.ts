import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
import { Navbar } from './core/navbar/navbar';
import { Footer } from './core/footer/footer';
import { ConferenceService } from './core/services/conference';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly conferenceService = inject(ConferenceService);

  readonly loadError = this.conferenceService.loadError;

  constructor() {
    // Chargement initial : toutes les pages (accueil, détail, admin...) lisent ce catalogue.
    // L'erreur est affichée grâce au signal loadError.
    this.conferenceService.getAllConferences().subscribe({ error: () => {} });
  }
}
