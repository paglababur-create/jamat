
export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  imageUrl: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  designation: string;
  imageUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
