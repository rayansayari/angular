import { Routes } from '@angular/router';
import { ConferenceList } from './conference-list/conference-list';
import { ConferenceDetail } from './conference-detail/conference-detail';
import { ConferenceEditor } from './conference-editor/conference-editor';
import { Registration } from './registration/registration';
import { Confirmation } from './confirmation/confirmation';

export const CONFERENCES_ROUTES: Routes = [
  { path: '', component: ConferenceList },
  { path: 'registration', component: Registration },
  { path: 'confirmation', component: Confirmation },
  // 'new' avant ':id', sinon « new » serait pris pour un identifiant
  { path: 'new', component: ConferenceEditor },
  { path: ':id', component: ConferenceDetail },
  { path: ':id/edit', component: ConferenceEditor },
];
