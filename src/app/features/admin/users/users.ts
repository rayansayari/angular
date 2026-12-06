import { Component, signal } from '@angular/core';

interface MockUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-admin-users',
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class AdminUsers {
  readonly users = signal<MockUser[]>([
    { id: 1, name: 'Ahmed Ben Salah', email: 'ahmed@esprit.tn', role: 'Participant' },
    { id: 2, name: 'Sarra Trabelsi', email: 'sarra@esprit.tn', role: 'Organisatrice' },
    { id: 3, name: 'Mohamed Ali', email: 'mohamed@esprit.tn', role: 'Participant' },
    { id: 4, name: 'Ines Gharbi', email: 'ines@esprit.tn', role: 'Administratrice' },
  ]);
}
