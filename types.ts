export enum PersonaType {
  DEAL_HUNTER = 'Caçador de Ofertas',
  CONVENIENCE = 'Cliente da Conveniência'
}

export enum Channel {
  INSTAGRAM = 'Instagram',
  FACEBOOK = 'Facebook',
  WHATSAPP = 'WhatsApp'
}

export interface CalendarEvent {
  day: string;
  theme: string;
  description: string;
  icon: string;
}

export interface GeneratedContent {
  headline: string;
  caption: string;
  callToAction: string;
  hashtags: string[];
}

export interface ProductPromo {
  name: string;
  originalPrice: number;
  discountPrice: number;
}
