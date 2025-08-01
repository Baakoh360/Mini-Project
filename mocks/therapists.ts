import { Therapist } from '@/types';

export const therapists: Therapist[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialties: ['Anxiety', 'Depression', 'Stress Management'],
    availability: 'Mon, Wed, Fri',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    bio: 'Dr. Johnson specializes in cognitive behavioral therapy with over 10 years of experience helping people overcome anxiety and depression.',
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialties: ['Trauma', 'PTSD', 'Grief Counseling'],
    availability: 'Tue, Thu, Sat',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    bio: 'Dr. Chen is a trauma specialist who uses a combination of EMDR and talk therapy to help clients process difficult experiences.',
  },
  {
    id: '3',
    name: 'Dr. Amara Patel',
    specialties: ['Relationships', 'Self-esteem', 'Work-life Balance'],
    availability: 'Mon, Tue, Thu',
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    bio: 'Dr. Patel focuses on helping clients build healthier relationships and improve self-worth through compassionate, solution-focused therapy.',
  },
  {
    id: '4',
    name: 'Dr. James Wilson',
    specialties: ['Addiction', 'Recovery', 'Behavioral Change'],
    availability: 'Wed, Fri, Sun',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    bio: 'Dr. Wilson specializes in addiction recovery and behavioral change, using motivational interviewing and cognitive approaches.',
  },
  {
    id: '5',
    name: 'Dr. Elena Rodriguez',
    specialties: ['Youth Counseling', 'Family Therapy', 'Identity'],
    availability: 'Mon, Wed, Sat',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    bio: 'Dr. Rodriguez works with adolescents and families, helping them navigate challenges related to identity, communication, and growth.',
  },
];