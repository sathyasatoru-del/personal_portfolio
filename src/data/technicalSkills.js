import {
  faHtml5,
  faCss3Alt,
  faJs,
  faVuejs,
  faReact,
  faBootstrap,
  faPhp,
  faLaravel,
  faJava,
  faTailwindCss,
} from '@fortawesome/free-brands-svg-icons'

import { faCode, faDatabase } from '@fortawesome/free-solid-svg-icons'

export const frontendSkills = [
  { name: 'HTML', level: 'Advanced', icon: faHtml5, color: '#e34f26' },
  { name: 'CSS', level: 'Advanced', icon: faCss3Alt, color: '#1572b6' },
  { name: 'Tailwind CSS', level: 'Intermediate', icon: faTailwindCss, color: '#06b6d4' },
  { name: 'Bootstrap', level: 'Intermediate', icon: faBootstrap, color: '#7952b3' },
  { name: 'JavaScript', level: 'Upper-Intermediate', icon: faJs, color: '#f7df1e' },
  { name: 'Vue.js', level: 'Upper-Intermediate', icon: faVuejs, color: '#4fc08d' },
  { name: 'React.js', level: 'Novice', icon: faReact, color: '#61dafb' },
]

export const backendSkillGroups = [
  {
    name: 'Programming / Database',
    skills: [
      { name: 'PHP', level: 'Intermediate', icon: faPhp, color: '#777bb4' },
      { name: 'Laravel', level: 'Beginner', icon: faLaravel, color: '#ff2d20' },
      { name: 'REST API', level: 'Upper-Intermediate', icon: faCode, color: '#16a36a' },
      { name: 'C / C++', level: 'Novice', icon: faCode, color: '#00599c' },
      { name: 'Java', level: 'Novice', icon: faJava, color: '#f89820' },
      { name: 'MySQL', level: 'Intermediate', icon: faDatabase, color: '#4479a1' },
    ],
  },
]
