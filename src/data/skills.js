import {
  faHtml5,
  faCss3Alt,
  faJs,
  faVuejs,
  faReact,
  faBootstrap,
  faPhp,
  faLaravel,
  faGitAlt,
  faGithub,
  faFigma,
  faJava,
} from '@fortawesome/free-brands-svg-icons';

import {
  faDatabase,
  faCode,
} from '@fortawesome/free-solid-svg-icons';

export const skillGroups = [
  {
    category: 'Frontend / Programming',
    number: '01',
    skills: [
      { name: 'HTML5', icon: faHtml5 },
      { name: 'CSS3', icon: faCss3Alt },
      { name: 'JavaScript', icon: faJs },
      { name: 'Vue.js', icon: faVuejs },
      { name: 'React.js', icon: faReact },
      { name: 'Tailwind CSS', icon: faCode },
      { name: 'Bootstrap', icon: faBootstrap },
      { name: 'C', icon: faCode },
      { name: 'C++', icon: faCode },
      { name: 'Java', icon: faJava },
    ],
  },
  {
    category: 'Backend',
    number: '02',
    skills: [
      { name: 'PHP', icon: faPhp },
      { name: 'Laravel', icon: faLaravel },
      { name: 'REST API', icon: faCode },
    ],
  },
  {
    category: 'Database',
    number: '03',
    skills: [
      { name: 'MySQL', icon: faDatabase },
    ],
  },
  {
    category: 'Tools',
    number: '04',
    skills: [
      { name: 'Git', icon: faGitAlt },
      { name: 'GitHub', icon: faGithub },
      { name: 'VS Code', icon: faCode },
      { name: 'Figma', icon: faFigma },
    ],
  },
];