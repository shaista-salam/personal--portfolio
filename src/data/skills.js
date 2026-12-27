import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaGitAlt,
  FaGithub
} from 'react-icons/fa'

import {
  SiTailwindcss,
  SiExpress,
  SiFlask,
  SiMysql,
  SiSqlite,
  SiCplusplus,
  SiC,
  SiVite
} from 'react-icons/si'

import { VscVscode } from 'react-icons/vsc'

import {
  Brain,
  Cpu,
  Network
} from 'lucide-react'

const skills = [

  {
    id: '01',
    title: 'Frontend Development',

    description:
      'Building responsive and interactive user interfaces.',

    technologies: [
      { name: 'HTML5', icon: FaHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
      { name: 'JavaScript', icon: FaJs },
      { name: 'React', icon: FaReact },
      { name: 'Tailwind CSS', icon: SiTailwindcss }
    ]
  },

  {
    id: '02',
    title: 'Backend Development',

    description:
      'Developing server-side applications and REST APIs.',

    technologies: [
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'Flask', icon: SiFlask }
    ]
  },

  {
    id: '03',
    title: 'Programming Languages',

    description:
      'Solving problems and implementing algorithms.',

    technologies: [
      { name: 'C', icon: SiC },
      { name: 'C++', icon: SiCplusplus },
      { name: 'Python', icon: FaPython },
      { name: 'Java', icon: FaJava }
    ]
  },

  {
    id: '04',
    title: 'Databases',

    description:
      'Designing relational databases and managing application data.',

    technologies: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'SQLite', icon: SiSqlite }
    ]
  },

  {
    id: '05',
    title: 'Tools & Technologies',

    description:
      'Managing source code and development workflows.',

    technologies: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'VS Code', icon: VscVscode },
      { name: 'Vite', icon: SiVite }
    ]
  },

  {
    id: '06',
    title: 'Currently Exploring',

    description:
      'Expanding my knowledge through coursework and personal projects.',

    technologies: [
      { name: 'Machine Learning', icon: Brain },
      { name: 'Artificial Intelligence', icon: Network },
      { name: 'Internet of Things', icon: Cpu }
    ]
  }

]

export default skills