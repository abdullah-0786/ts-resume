type theme = 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' | 'inherit';

// Colors reference theme-aware CSS variables (see _themes.scss) so the bars
// adapt to light / dark mode.
function skills(confidence: number): { confidence: number; color: string; theme: theme } {
  if (confidence >= 85) return { confidence, color: 'var(--bar-primary)', theme: 'primary' };
  if (confidence >= 60) return { confidence, color: 'var(--bar-secondary)', theme: 'secondary' };
  if (confidence >= 40) return { confidence, color: 'var(--bar-success)', theme: 'success' };
  if (confidence >= 20) return { confidence, color: 'var(--bar-warning)', theme: 'warning' };
  else return { confidence, color: 'var(--bar-error)', theme: 'error' };
}

export default [
  {
    name: 'NodeJs',
    ...skills(75),
  },
  {
    name: 'NestJs',
    ...skills(80),
  },
  {
    name: 'React',
    ...skills(65),
  },
  {
    name: 'Next',
    ...skills(40),
  },
  {
    name: 'Micro Services',
    ...skills(50),
  },
  {
    name: 'RabbitMQ',
    ...skills(30),
  },
  {
    name: 'Kafka',
    ...skills(25),
  },
  {
    name: 'PostgreSql',
    ...skills(70),
  },
  {
    name: 'MongoDB',
    ...skills(80),
  },
  {
    name: 'MySql',
    ...skills(70),
  },
  {
    name: 'Mongo Atlas',
    ...skills(75),
  },
  {
    name: 'SSMS',
    ...skills(50),
  },
  {
    name: 'MySql Workbench',
    ...skills(50),
  },
  // {
  //   name: 'Sequelize',
  //   ...skills(60),
  // },
  // {
  //   name: 'Socketio',
  //   ...skills(60),
  // },
  // {
  //   name: 'Twilio',
  //   ...skills(50),
  // },
  // {
  //   name: 'css',
  //   ...skills(40),
  // },
  // {
  //   name: 'Bootstrap',
  //   ...skills(60),
  // },
  // {
  //   name: 'Flexbox',
  //   ...skills(40),
  // },
  {
    name: 'Prisma',
    ...skills(75),
  },
  {
    name: 'Mongoose',
    ...skills(70),
  },
  {
    name: 'TypeORM',
    ...skills(40),
  },
  {
    name: 'Sequelize',
    ...skills(40),
  },
  {
    name: 'Firebase',
    ...skills(50),
  },
  {
    name: 'AWS',
    ...skills(40),
  },
  {
    name: 'Azure DevOps',
    ...skills(30),
  },
  {
    name: 'Git',
    ...skills(65),
  },
  {
    name: 'Postman',
    ...skills(70),
  },
  {
    name: 'Keycloak',
    ...skills(40),
  },
  {
    name: '.Net Core',
    ...skills(30),
  },
  {
    name: 'Entity Framework',
    ...skills(25),
  },
];
