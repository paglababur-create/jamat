
import { NavItem, NewsItem, LeadershipMember } from './types.ts';

export const NAV_ITEMS: NavItem[] = [
  { label: 'হোম', href: '#' },
  { label: 'পরিচিতি', href: '#about' },
  { label: 'কর্মসূচি', href: '#activities' },
  { label: 'নেতৃত্ব', href: '#leadership' },
  { label: 'মিডিয়া', href: '#news' },
  { label: 'যোগাযোগ', href: '#contact' },
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: '1',
    title: 'সামাজিক সেবামূলক কর্মকাণ্ডে জামায়াতে ইসলামীর নতুন উদ্যোগ',
    date: '২০ মে ২০২৪',
    excerpt: 'সারাদেশে দরিদ্র মানুষের মাঝে ত্রাণ সামগ্রী বিতরণ ও চিকিৎসা ক্যাম্প পরিচালনার সিদ্ধান্ত নিয়েছে সংগঠনটি।',
    category: 'সামাজিক সেবা',
    imageUrl: 'https://picsum.photos/seed/news1/800/400',
  },
  {
    id: '2',
    title: 'শিক্ষা প্রসারে জামায়াতের নতুন শিক্ষা পরিকল্পনা ঘোষণা',
    date: '১৫ মে ২০২৪',
    excerpt: 'নৈতিক শিক্ষার ওপর গুরুত্বারোপ করে নতুন শিক্ষা সহায়তা কর্মসূচি শুরু করার পরিকল্পনা হাতে নেওয়া হয়েছে।',
    category: 'শিক্ষা',
    imageUrl: 'https://picsum.photos/seed/news2/800/400',
  },
  {
    id: '3',
    title: 'কেন্দ্রীয় মজলিসে শুরার বার্ষিক অধিবেশন সম্পন্ন',
    date: '১০ মে ২০২৪',
    excerpt: 'সংগঠনের অভ্যন্তরীণ শৃঙ্খলা ও আগামী বছরের কর্মপরিকল্পনা নিয়ে বিস্তারিত আলোচনা করা হয়।',
    category: 'সাংগঠনিক',
    imageUrl: 'https://picsum.photos/seed/news3/800/400',
  },
];

export const LEADERSHIP: LeadershipMember[] = [
  {
    id: '1',
    name: 'ডা. শফিকুর রহমান',
    designation: 'আমীরে জামায়াত',
    imageUrl: 'https://picsum.photos/seed/leader1/300/300',
  },
  {
    id: '2',
    name: 'অধ্যাপক মুজিবুর রহমান',
    designation: 'নায়েবে আমীর',
    imageUrl: 'https://picsum.photos/seed/leader2/300/300',
  },
  {
    id: '3',
    name: 'মাওলানা এ টি এম মাছুম',
    designation: 'ভারপ্রাপ্ত সেক্রেটারি জেনারেল',
    imageUrl: 'https://picsum.photos/seed/leader3/300/300',
  },
];
