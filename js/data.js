'use strict';

window.PORTFOLIO_DATA = {
  skills: [
    {
      title: 'Web Technologies',
      category: 'web',
      icon: '&#127760;',
      items: ['HTML5', 'CSS3', 'ReactJS', 'Node.js', 'ExpressJS', 'Django']
    },
    {
      title: 'AI & LLM Technologies',
      category: 'ai',
      icon: '&#129504;',
      items: [
        'LLMs',
        'LangChain',
        'NLP',
        'Semantic Analysis',
        'Tokenization',
        'NER',
        'Cosine Similarity'
      ]
    },
    {
      title: 'Programming Languages',
      category: 'core',
      icon: '&#128187;',
      items: ['Python', 'JavaScript', 'Java', 'C++', 'C']
    },
    {
      title: 'Databases',
      category: 'web',
      icon: '&#128451;',
      items: ['MySQL', 'MongoDB', 'SQLite', 'Oracle']
    },
    {
      title: 'Cloud & Developer Tools',
      category: 'core',
      icon: '&#9729;&#65039;',
      items: ['AWS EC2', 'AWS S3', 'IAM & VPC', 'CI/CD Pipelines', 'Git', 'GitHub', 'VS Code']
    },
    {
      title: 'Soft Skills',
      category: 'soft',
      icon: '&#129309;',
      items: [
        'Problem Solving',
        'Communication',
        'Teamwork',
        'Leadership',
        'Adaptability',
        'Time Management'
      ]
    }
  ],

  projects: [
    {
      title: 'AI Interview Simulator',
      date: 'March 2026',
      summary:
        'An AI-powered mock interview platform built with the MERN stack, featuring resume-based question generation and automated interview evaluation.',
      highlights: [
        'Integrated LLMs and NLP techniques (Tokenization, NER, Cosine Similarity) for dynamic question generation, voice interaction, and semantic response analysis.',
        'Implemented similarity-based response evaluation and performance scoring to assess candidate answers and deliver actionable feedback.'
      ],
      stack: ['MongoDB', 'ExpressJS', 'ReactJS', 'Node.js', 'LLMs', 'NLP', 'Cosine Similarity'],
      githubUrl: 'https://github.com/SakethAdithya'
    },
    {
      title: 'CampusConnect',
      date: 'July 2025',
      summary:
        'A full-stack campus management web application streamlining student collaboration and campus operations with Django and SQLite.',
      highlights: [
        'Built four dedicated modules: issue reporting, lost-and-found management, project collaboration, and peer tutoring.',
        'Designed clean application workflows and an intuitive user experience using HTML, CSS, JavaScript, and Django.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Django', 'SQLite'],
      githubUrl: 'https://github.com/SakethAdithya'
    }
  ],

  achievements: [
    {
      icon: '&#128187;',
      title: '500+ DSA Problems Solved',
      description: 'Consistent algorithmic problem solving across competitive coding platforms.',
      badge: 'Data Structures & Algorithms'
    },
    {
      icon: '&#129352;',
      title: '2nd Place — Ideation Contest',
      description: 'Secured runner-up position in the Ideation Contest conducted by Swayam E-Cell, VCE.',
      badge: 'Innovation & Pitching'
    },
    {
      icon: '&#127942;',
      title: 'Consolation Prize — Code and Cognition 2K25',
      description:
        'Department-level hackathon organized by AI/ML Club CogNext and CSI Student Chapter, VCE.',
      badge: 'February 2025'
    },
    {
      icon: '&#128220;',
      title: 'CISCO Python Essentials 1 & 2',
      description: 'Certified in foundational and intermediate Python programming through Cisco Networking Academy.',
      badge: 'Certification • 2025'
    },
    {
      icon: '&#9749;',
      title: 'Programming using Java',
      description: 'Successfully completed the Programming using Java certification on Infosys SpringBoard.',
      badge: 'Infosys SpringBoard'
    }
  ]
};
