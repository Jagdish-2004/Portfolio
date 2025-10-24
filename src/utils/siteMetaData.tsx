export interface SiteMetadata {
  title: string;
  author: string;
  headerTitle: string;
  description: string;
  language: string;
  theme: 'system' | 'dark' | 'light';
  siteUrl: string;
  siteLogo: string;
  socialBanner: string;
  email: string;
  github: string;
  twitter: string;
  facebook: string;
  youtube: string;
  linkedin: string;
  dribbble: string;
  instagram: string;
  locale: string;
}

export const siteMetadata: SiteMetadata = {
  title: 'Portfolio',
  author: 'Jagdish',
  headerTitle: 'Next.js Portfolio',
  description: 'A portfolio created with Next.js, Tailwind.css and contentlayer.',
  language: 'en-us',
  theme: 'system', // system, dark or light
  siteUrl: 'https://create-blog-with-nextjs.vercel.app', // your website URL
  siteLogo: '/logo.png',
  socialBanner: '/social-banner.png', // add social banner in the public folder
  email: 'choudharyjagdish2004p@gmail.com',
  github: 'https://github.com/Jagdish-2004',
  twitter: 'https://twitter.com',
  facebook: 'https://facebook.com',
  youtube: 'https://youtube.com',
  linkedin: 'https://www.linkedin.com/in/jagdish-choudhary-p2004',
  dribbble: 'https://www.dribbble.com',
  instagram: 'https://www.instagram.com/jagdish_20_05',
  locale: 'en-US',
};
