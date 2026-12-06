import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { BookingService } from '../../../core/services/booking';

@Component({
  selector: 'app-user-profile',
  imports: [FormsModule, UpperCasePipe, DatePipe],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
  private readonly bookingService = inject(BookingService);

  readonly bookedConferences = this.bookingService.bookedConferences;
  readonly bookedCount = this.bookingService.bookedCount;

  user = {
    firstName: 'Ahmed',
    lastName: 'Ben Salah',
    email: 'ahmed@esprit.tn',
  };
  editing = false;

  toggleEdit(): void {
    this.editing = !this.editing;
  }
}