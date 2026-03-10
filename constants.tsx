
import { REVIEWS as CONFIG_REVIEWS, FAQS as CONFIG_FAQS, BUSINESS } from './businessConfig';

export const REVIEWS = CONFIG_REVIEWS;
export const FAQS = CONFIG_FAQS;

export const BRANDS = [
  { name: 'HP', url: '/Brands/hp_150x45.png' },
  { name: 'Brother', url: '/Brands/brother_150x45.png' },
  { name: 'Canon', url: '/Brands/canon_150x45.png' },
  { name: 'Dell', url: '/Brands/dell_150x45.png' },
  { name: 'Epson', url: '/Brands/epson_150x45.png' },
  { name: 'Konica Minolta', url: '/Brands/konica_150x45.png' },
  { name: 'Lexmark', url: '/Brands/lexmark_150x45.png' },
  { name: 'Panasonic', url: '/Brands/panasonic_150x45.png' },
  { name: 'Ricoh', url: '/Brands/ricoh_150x45.png' },
  { name: 'Samsung', url: '/Brands/samsung_150x45.png' },
  { name: 'Sharp', url: '/Brands/sharp_150x45.png' },
  { name: 'Toshiba', url: '/Brands/toshiba_150x45.png' },
  { name: 'Xerox', url: '/Brands/xerox_150x45.png' },
];

export const BLOG_POSTS = [
  {
    id: '1',
    title: 'How to Reduce Office Printing Costs by 30%',
    excerpt: `Simple strategies for ${BUSINESS.city} businesses to optimize their fleet and supply chain.`,
    imageUrl: BUSINESS.images.blogPost1,
    link: '#',
  },
  {
    id: '2',
    title: 'Inkjet vs. Laser: Which is Right for Your SMB?',
    excerpt: `Comparing total cost of ownership for modern printer technologies in ${BUSINESS.region}.`,
    imageUrl: BUSINESS.images.blogPost2,
    link: '#',
  },
  {
    id: '3',
    title: 'The Hidden Risks of Using Non-OEM Toner',
    excerpt: 'Why original equipment manufacturer supplies save you money in the long run.',
    imageUrl: BUSINESS.images.blogPost3,
    link: '#',
  },
];
