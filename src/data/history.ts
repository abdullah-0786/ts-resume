const history = {
  education: [
    {
      id: 1,
      period: 'In Progress',
      school: 'NED University',
      degree: 'Masters in Data Science',
      description: '<p>Pursuing with a CGPA of 3.34</p>',
    },
    {
      id: 2,
      period: 'Aug 2017 - May 2021',
      school: 'IQRA University',
      degree: 'Bachelors in Computer Science',
      description: '<p>Graduated with a CGPA of 3.55</p>',
    },
  ],
  // Shown beside Education. `description` is optional HTML (e.g. what it was awarded for).
  achievements: [
    {
      id: 1,
      period: '2024',
      title: 'Certificate of Recognition',
      issuer: 'Koderlabs',
      description: '',
    },
    {
      id: 2,
      period: '2022',
      title: 'Certificate of Recognition',
      issuer: 'Concave Ventures',
      description: '',
    },
  ],
  career: [
    {
      id: 1,
      period: 'Aug 2023 – Present',
      company: 'Koderlabs',
      title: 'Senior Software Engineer',
      description:
        '<p>Lead backend development in NestJS and TypeScript with Prisma over PostgreSQL; handle database migration and recovery, BI reporting, and AWS deployment.</p>',
    },
    {
      id: 2,
      period: 'Mar 2021 – Aug 2023',
      company: 'Concave Ventures',
      title: 'Software Engineer',
      description:
        '<p>Built full-stack web applications across agritech, e-commerce, and CRM domains using the MERN and .NET stacks.</p>',
    },
  ],
};

export default history;
