export const CONFERENCE_CATEGORIES = ['Web', 'Cloud', 'IA', 'Cybersécurité', 'Data', 'Autre'];

export interface Conference {
  id: number;
  title: string;
  description: string;
  category: string;
  place: string;
  date: Date;
  maxParticipants: number;
  nbParticipants: number;
}
