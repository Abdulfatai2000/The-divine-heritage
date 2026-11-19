export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  cover: string;
  price: number;
  format: string;
  category: string;
  summary: string;
  year: string;
  isFlagship?: boolean;
};

export const books: Book[] = [
  {
    slug: 'final-year-chronicles',
    title: 'Final Year Chronicles',
    subtitle: 'Navigating the Defining Season with Purpose, Faith, and Excellence',
    cover: '/images/books-cover/final-year-chronicles.jpg',
    price: 8500,
    format: 'Hardcover & Digital',
    category: 'Purpose & Leadership',
    year: '2026',
    summary:
      'A deeply reflective guide and personal roadmap designed to inspire graduating scholars, young ministers, and emerging leaders through transitional seasons.',
    isFlagship: true,
  },
  {
    slug: 'the-rich-beggar',
    title: 'The Rich Beggar',
    subtitle: 'Harnessing the riches within and around you',
    cover: '/images/books-cover/the-rich-beggar.jpg',
    price: 7500,
    format: 'Paperback & eBook',
    category: 'Purpose & Wealth',
    year: '2024',
    summary:
      'A call to recognise the gifts, resources and opportunities already within reach — and to steward them with wisdom.',
  },
  {
    slug: 'get-out-of-my-head',
    title: 'Get Out of My Head',
    subtitle: 'Replace internal struggles with the voice of God',
    cover: '/images/books-cover/get-out-of-my-head.jpg',
    price: 6000,
    format: 'Paperback & eBook',
    category: 'Faith',
    year: '2023',
    summary:
      'A practical guide to quieting anxious thoughts and building an inner life anchored in truth.',
  },
  {
    slug: 'a-year-of-positive-thinking',
    title: 'A Year of Positive Thinking',
    subtitle: 'Daily inspiration, wisdom and courage',
    cover: '/images/books-cover/a-year-of-positive-thinking.jpg',
    price: 5500,
    format: 'Devotional',
    category: 'Devotional',
    year: '2023',
    summary:
      'Three hundred and sixty-five short reflections to start each day with clarity and courage.',
  },
  {
    slug: 'an-autumn-journey',
    title: 'An Autumn Journey',
    subtitle: 'A spiritual memoir',
    cover: '/images/books-cover/final-year-chronicles.jpg',
    price: 8000,
    format: 'Hardcover',
    category: 'Memoir',
    year: '2022',
    summary:
      'An honest account of seasons of loss, change and renewal, told with grace.',
  },
  {
    slug: 'sea-witch',
    title: 'Sea Witch',
    subtitle: 'A novel',
    cover: '/images/books-cover/final-year-chronicles.jpg',
    price: 9000,
    format: 'Paperback',
    category: 'Fiction',
    year: '2021',
    summary:
      'A sweeping tale of sacrifice and identity set against a restless sea.',
  },
  {
    slug: 'flying-ant-day',
    title: 'Flying Ant Day',
    subtitle: 'A satire',
    cover: '/images/books-cover/final-year-chronicles.jpg',
    price: 6500,
    format: 'Paperback & eBook',
    category: 'Fiction',
    year: '2020',
    summary:
      'A sharp, humorous look at ambition, crowds and the strange rituals of modern life.',
  },
];

export type Work = {
  slug: string;
  title: string;
  cover: string;
  category: string;
  client: string;
  summary: string;
};

export const works: Work[] = [
  {
    slug: 'sunday-service',
    title: 'Sunday Service Campaign',
    cover: '/images/profile/hero-study.jpg',
    category: 'Faith & Community',
    client: 'Church ministry',
    summary: 'Bold, joyful event artwork for a weekly worship gathering.',
  },
  {
    slug: 'open-admission',
    title: 'Open Admission Campaign',
    cover: '/images/books-cover/final-year-chronicles.jpg',
    category: 'Education',
    client: 'University',
    summary: 'Admissions flyer system combining clear dates with confident imagery.',
  },
  {
    slug: 'referral-programme',
    title: 'Referral Programme',
    cover: '/images/profile/hero-study.jpg',
    category: 'Business',
    client: 'Real estate firm',
    summary: 'Print-ready referral flyer explaining a simple reward in three steps.',
  },
  {
    slug: 'business-inspiration',
    title: 'Business Inspiration',
    cover: '/images/books-cover/final-year-chronicles.jpg',
    category: 'Business',
    client: 'Consultancy',
    summary: 'Corporate one-pager presenting services and reasons to choose the firm.',
  },
  {
    slug: 'final-year-chronicles-cover',
    title: 'Final Year Chronicles — Cover Direction',
    cover: '/images/books-cover/final-year-chronicles.jpg',
    category: 'Publishing',
    client: 'Book publishing',
    summary: 'Cover direction, gold foil styling, and layout for the flagship publication.',
  },
];

export const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`;

export const getBook = (slug: string) => books.find((b) => b.slug === slug);

