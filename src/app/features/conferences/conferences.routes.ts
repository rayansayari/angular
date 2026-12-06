import { Routes } from '@angular/router';
import { ConferenceList } from './conference-list/conference-list';
import { ConferenceDetail } from './conference-detail/conference-detail';
import { Registration } from './registration/registration';
import { Confirmation } from './confirmation/confirmation';

export const CONFERENCES_ROUTES: Routes = [
  { path: '', component: ConferenceList },
  { path: 'registration', component: Registration },
  { path: 'confirmation', component: Confirmation },
  { path: ':id', component: ConferenceDetail },
];
