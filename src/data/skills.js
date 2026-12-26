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
  faTailwindCss,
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
      { name: 'HTML5', icon: faHtml5, color: '#e34f26' },
      { name: 'CSS3', icon: faCss3Alt, color: '#1572b6' },
      { name: 'JavaScript', icon: faJs, color: '#f7df1e' },
      { name: 'Vue.js', icon: faVuejs, color: '#4fc08d' },
      { name: 'React.js', icon: faReact, color: '#61dafb' },
      { name: 'Tailwind CSS', icon: faTailwindCss, color: '#06b6d4' },
      { name: 'Bootstrap', icon: faBootstrap, color: '#7952b3' },
      { name: 'C', icon: faCode, color: '#a8b9cc' },
      { name: 'C++', icon: faCode, color: '#00599c' },
      { name: 'Java', icon: faJava, color: '#f89820' },
    ],
  },
  {
    category: 'Backend',
    number: '02',
    skills: [
      { name: 'PHP', icon: faPhp, color: '#777bb4' },
      { name: 'Laravel', icon: faLaravel, color: '#ff2d20' },
      { name: 'REST API', icon: faCode, color: '#16a36a' },
    ],
  },
  {
    category: 'Database',
    number: '03',
    skills: [
      { name: 'MySQL', icon: faDatabase, color: '#4479a1' },
    ],
  },
  {
    category: 'Tools',
    number: '04',
    skills: [
      { name: 'Git', icon: faGitAlt, color: '#f03c2e' },
      { name: 'GitHub', icon: faGithub, color: '#181717' },
      { name: 'VS Code', icon: faCode, color: '#007acc' },
      { name: 'Figma', icon: faFigma, color: '#f24e1e' },
    ],
  },
];
