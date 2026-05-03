export type ScholarshipType = 'Full' | 'Partial';

export interface University {
  id: string;
  name: string;
  country: string;
  city: string;
  image: string;
  logo: string;
  rating: number;
  description: string;
  scholarships: {
    title: string;
    type: ScholarshipType;
    eligibility: string;
    deadline: string;
    description: string;
  }[];
  accommodation: {
    type: 'On-Campus' | 'Off-Campus' | 'Both';
    availability: 'Easy' | 'Limited' | 'Competitive';
    startingCost: string;
    description: string;
  };
  degreeLevels: string[];
  fieldsOfStudy: string[];
  estimatedCost: string;
  highAcceptanceRate: boolean;
  reviews: {
    user: string;
    text: string;
    rating: number;
    date: string;
  }[];
}

export const universities: University[] = [
  {
    id: 'u1',
    name: 'University of Amsterdam',
    country: 'Netherlands',
    city: 'Amsterdam',
    image: 'https://images.unsplash.com/photo-1541339907198-e08759df9a65?auto=format&fit=crop&q=80&w=800',
    logo: 'https://logo.clearbit.com/uva.nl',
    rating: 4.8,
    description: 'A world-class research university located in the heart of Amsterdam, known for its vibrant international community.',
    scholarships: [
      {
        title: 'Amsterdam Merit Scholarship',
        type: 'Full',
        eligibility: 'Outstanding non-EU residents',
        deadline: 'Jan 15',
        description: 'Covers full tuition plus a living allowance.'
      }
    ],
    accommodation: {
      type: 'Both',
      availability: 'Limited',
      startingCost: '€600/month',
      description: 'The university helps students find housing via partners, but it is competitive.'
    },
    degreeLevels: ["Bachelor's", "Master's"],
    fieldsOfStudy: ['Psychology', 'Business', 'Artificial Intelligence'],
    estimatedCost: '€2,300 - €12,000 / year',
    highAcceptanceRate: false,
    reviews: [
      { user: 'Sarah J.', text: 'Amazing campus and very supportive international office!', rating: 5, date: '2024-03-10' }
    ]
  },
  {
    id: 'u2',
    name: 'Technical University of Munich',
    country: 'Germany',
    city: 'Munich',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    logo: 'https://logo.clearbit.com/tum.de',
    rating: 4.9,
    description: 'One of Europes top-ranked technical universities, facilitating innovation and entrepreneurship.',
    scholarships: [
      {
        title: 'Deutschlandstipendium',
        type: 'Partial',
        eligibility: 'All students',
        deadline: 'Nov 30',
        description: '€300 per month regardless of income.'
      }
    ],
    accommodation: {
      type: 'Off-Campus',
      availability: 'Easy',
      startingCost: '€500/month',
      description: 'Vibrant student housing scene outside the main campus.'
    },
    degreeLevels: ["Bachelor's", "Master's", 'PhD'],
    fieldsOfStudy: ['Engineering', 'Computer Science', 'Physics'],
    estimatedCost: '€0 - €1,500 / semostor',
    highAcceptanceRate: true,
    reviews: [
      { user: 'Lukas M.', text: 'Top tier engineering programs with low tuition fees.', rating: 5, date: '2024-01-22' }
    ]
  },
  {
    id: 'u3',
    name: 'University of Toronto',
    country: 'Canada',
    city: 'Toronto',
    image: 'https://images.unsplash.com/photo-1523050335382-4c6326084478?auto=format&fit=crop&q=80&w=800',
    logo: 'https://logo.clearbit.com/utoronto.ca',
    rating: 4.7,
    description: 'A global leader in higher education and research, offering a diverse array of programs across three campuses.',
    scholarships: [
      {
        title: 'Lester B. Pearson International Scholarship',
        type: 'Full',
        eligibility: 'International students',
        deadline: 'Jan 15',
        description: 'Full tuition, books, incidental fees, and full residence support for four years.'
      }
    ],
    accommodation: {
      type: 'On-Campus',
      availability: 'Easy',
      startingCost: '$1,200/month',
      description: 'Guaranteed housing for first-year international students.'
    },
    degreeLevels: ["Bachelor's", "Master's"],
    fieldsOfStudy: ['Medicine', 'Humanities', 'Data Science'],
    estimatedCost: '$6,000 - $60,000 / year',
    highAcceptanceRate: true,
    reviews: [
      { user: 'Elena K.', text: 'The city is great and the scholarship support is life-changing.', rating: 4, date: '2024-02-05' }
    ]
  },
  {
    id: 'u4',
    name: 'National University of Singapore',
    country: 'Singapore',
    city: 'Singapore',
    image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=800',
    logo: 'https://logo.clearbit.com/nus.edu.sg',
    rating: 4.9,
    description: 'Consistently ranked as one of the best universities in Asia and the world.',
    scholarships: [
      {
        title: 'Science & Technology Undergraduate Scholarship',
        type: 'Full',
        eligibility: 'Asian residents',
        deadline: 'Mar 1',
        description: 'Covers tuition and provides a generous annual allowance.'
      }
    ],
    accommodation: {
      type: 'On-Campus',
      availability: 'Competitive',
      startingCost: 'S$400/month',
      description: 'Halls of residence provide a vibrant cultural experience.'
    },
    degreeLevels: ["Bachelor's", "Master's"],
    fieldsOfStudy: ['Natural Sciences', 'Informatics', 'Law'],
    estimatedCost: 'S$17,000 - S$30,000 / year',
    highAcceptanceRate: false,
    reviews: [
      { user: 'Wei L.', text: 'World-class facilities and very high academic standards.', rating: 5, date: '2024-04-01' }
    ]
  },
  {
    id: 'u5',
    name: 'University of Auckland',
    country: 'New Zealand',
    city: 'Auckland',
    image: 'https://images.unsplash.com/photo-1541339907198-e08759df9a65?auto=format&fit=crop&q=80&w=800',
    logo: 'https://logo.clearbit.com/auckland.ac.nz',
    rating: 4.6,
    description: 'New Zealands highest-ranked university, offering a unique Pacific perspective.',
    scholarships: [
      {
        title: 'International Excellence Scholarship',
        type: 'Partial',
        eligibility: 'High achieving international students',
        deadline: 'Nov 21',
        description: 'Up to $10,000 towards tuition fees.'
      }
    ],
    accommodation: {
      type: 'Both',
      availability: 'Easy',
      startingCost: '$300/week',
      description: 'Many options near the campus including student villages.'
    },
    degreeLevels: ["Bachelor's", "Master's"],
    fieldsOfStudy: ['Environmental Science', 'Māori Studies', 'Design'],
    estimatedCost: 'NZ$35,000 - NZ$50,000 / year',
    highAcceptanceRate: true,
    reviews: [
      { user: 'Liam T.', text: 'Beautiful country and the accommodation was easy to secure.', rating: 5, date: '2023-12-15' }
    ]
  }
];
