import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  name = signal('');
  email = signal('');
  message = signal('');
  sent = signal(false);

  send(): void {
    if (!this.name().trim() || !this.email().trim() || !this.message().trim()) return;
    this.sent.set(true);
    this.name.set('');
    this.email.set('');
    this.message.set('');
  }
}
