export interface Job {
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Project {
  name: string;
  url: string;
}

export interface Award {
  title: string;
  year: number;
}

export const resume = {
  name: 'Divya Patel',
  role: 'Senior Front-End Developer',
  location: 'Vadodara, Gujarat, India',
  phone: '+91 76986 02736',
  email: 'divya.patel11793@gmail.com',
  linkedin: 'https://www.linkedin.com/in/your-username',
  github: 'https://www.linkedin.com/in/divya-patel-06b84117a',
  yearsOfExperience: 9,
  summary:
    'Senior Front-End Developer with 9 years of experience designing and delivering responsive, cross-browser web interfaces for product and service companies. Proficient in React, Next.js, TypeScript, Vue.js and Sitecore, with a strong focus on reusable UI components built in Storybook. Applies AI tools such as Claude to streamline development workflows.',
  skills: [
    {
      title: 'Languages',
      items: ['TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Sass'],
    },
    {
      title: 'Frameworks',
      items: ['React', 'Next.js', 'Vue.js', 'Bootstrap 4/5', 'jQuery'],
    },
    { title: 'CMS', items: ['Sitecore', 'Sitecore MVC'] },
    { title: 'AI tools', items: ['Claude', 'ChatGPT', 'Gemini'] },
    {
      title: 'Tools',
      items: ['Storybook', 'Git', 'GitHub', 'Bitbucket', 'Figma to HTML'],
    },
  ] as SkillGroup[],
  practices: [
    'Logical, maintainable code',
    'Custom JavaScript functionality',
    'User-focused interface design',
    'Responsive, cross-device layouts',
    'Reusable, modular UI components',
    'WCAG AA accessibility',
  ],
  experience: [
    {
      company: 'IDX',
      role: 'Senior Front-End Engineer',
      start: 'Oct 2022',
      end: 'Present',
      bullets: [
        'Develop scalable, maintainable web applications on Sitecore MVC.',
        'Build interactive interfaces in Vue.js, using Vuex for state management and Vue Router for navigation.',
        'Implement client-side logic in modern JavaScript (ES6+) with modular Sass styling.',
        'Develop and test reusable UI components in isolation using Storybook.',
        'Collaborate through Git and Bitbucket version-control workflows.',
      ],
    },
    {
      company: 'Intricare Technologies',
      role: 'Front-End Developer',
      start: 'Dec 2021',
      end: 'Sep 2022',
      bullets: [
        'Applied Bootstrap 4 and 5 for design consistency; managed project workflow with GitHub and task runners.',
        'Shaped design decisions around user experience principles to improve usability and engagement.',
      ],
    },
    {
      company: 'Swisstech Unicorn Corp LLP',
      role: 'UI Developer',
      start: 'Apr 2021',
      end: 'Nov 2021',
      bullets: [
        'Implemented consistent, modern interfaces with Bootstrap 4 and CSS3; added interactive features using jQuery.',
        'Partnered with developers to align front-end design with the PHP project architecture.',
      ],
    },
    {
      company: 'Bitbuffs Technologies Pvt Ltd',
      role: 'Web Designer',
      start: 'May 2019',
      end: 'Oct 2019',
      bullets: [
        'Designed and developed responsive web pages with Bootstrap and CSS, applying MVC architecture principles in collaboration with development teams.',
      ],
    },
    {
      company: 'Megh Technologies',
      role: 'UI Developer',
      start: 'Mar 2018',
      end: 'Apr 2019',
      bullets: [
        'Resolved cross-browser compatibility issues and built custom jQuery animation plugins to enhance interactivity.',
        'Integrated UI components into MVC project architecture alongside development teams.',
      ],
    },
    {
      company: 'Bharti Soft Tech Pvt Ltd',
      role: 'Junior UI Developer',
      start: 'Jun 2016',
      end: 'Feb 2018',
      bullets: [
        'Translated PSD designs into pixel-accurate, responsive HTML layouts.',
        'Optimised page load times, resolved cross-browser issues and integrated third-party libraries.',
      ],
    },
  ] as Job[],
  projects: [
    { name: 'Vodafone', url: 'https://www.vodafone.com/' },
    { name: 'Diageo', url: 'https://www.diageo.com/en' },
    { name: 'AtkinsRéalis', url: 'https://www.atkinsrealis.com/' },
    { name: 'Invaio', url: 'https://www.invaio.com/' },
    { name: 'Naspers', url: 'https://www.naspers.com/' },
  ] as Project[],
  education: {
    degree: 'Bachelor of Computer Application',
    school: 'Smt. S.J. Varmora BBA & BCA Mahila College, Surendranagar, Gujarat',
    year: 2013,
  },
  awards: [
    { title: 'Star Performance Award', year: 2025 },
    { title: 'Star Performance Award', year: 2023 },
    { title: 'Going an Extra Mile Award', year: 2018 },
    { title: 'Pat on the Back Award', year: 2018 },
  ] as Award[],
};
