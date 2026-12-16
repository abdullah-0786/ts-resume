/*
  Skills, grouped like the CV. Logos are Devicon SVGs (TypeORM, Keycloak, Snowflake from Simple Icons) in public/images/skills/.
  - `icon`: file name in /images/skills (omit to show a text tile instead).
  - `invertOnDark`: logo is mostly black, so it is inverted on the dark theme.
  - `core`: featured as a large tile in "Core stack"; everything else scrolls in the marquee.
*/
export interface SkillItem {
  name: string;
  icon?: string;
  invertOnDark?: boolean;
  core?: boolean;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    items: [
      { name: 'TypeScript', icon: 'typescript.svg', core: true },
      { name: 'JavaScript', icon: 'javascript.svg' },
      { name: 'SQL' },
      { name: 'PHP', icon: 'php.svg' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: 'nodejs.svg', core: true },
      { name: 'NestJS', icon: 'nestjs.svg', core: true },
      { name: 'Express', icon: 'express.svg', invertOnDark: true },
      { name: 'GraphQL', icon: 'graphql.svg' },
      { name: 'Socket.IO', icon: 'socketio.svg', invertOnDark: true },
      { name: 'Microservices' },
      { name: 'RabbitMQ', icon: 'rabbitmq.svg' },
      { name: 'Kafka', icon: 'apachekafka.svg', invertOnDark: true },
      { name: 'Redis', icon: 'redis.svg' },
      { name: 'Prisma', icon: 'prisma.svg', invertOnDark: true },
      { name: 'TypeORM', icon: 'typeorm.svg' },
      { name: 'Sequelize', icon: 'sequelize.svg' },
      { name: 'Mongoose', icon: 'mongoose.svg' },
      { name: 'Swagger', icon: 'swagger.svg' },
      { name: 'Keycloak', icon: 'keycloak.svg', invertOnDark: true },
      { name: '.NET Core', icon: 'dotnetcore.svg' },
      { name: 'Entity Framework' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: 'react.svg' },
      { name: 'Next.js', icon: 'nextjs.svg', invertOnDark: true },
      { name: 'Redux', icon: 'redux.svg' },
      { name: 'Bootstrap', icon: 'bootstrap.svg' },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql.svg', core: true },
      { name: 'MySQL', icon: 'mysql.svg' },
      { name: 'MongoDB', icon: 'mongodb.svg' },
      { name: 'SQL Server', icon: 'microsoftsqlserver.svg' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: [
      { name: 'AWS', icon: 'amazonwebservices.svg', invertOnDark: true, core: true },
      { name: 'Azure', icon: 'azure.svg' },
      { name: 'Azure DevOps', icon: 'azuredevops.svg' },
      { name: 'Docker', icon: 'docker.svg' },
      { name: 'Firebase', icon: 'firebase.svg' },
    ],
  },
  {
    title: 'Data & BI',
    items: [{ name: 'Snowflake', icon: 'snowflake.svg' }, { name: 'Holistics' }],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: 'git.svg' },
      { name: 'Postman', icon: 'postman.svg' },
      { name: 'DBeaver', icon: 'dbeaver.svg' },
      { name: 'Sentry', icon: 'sentry.svg', invertOnDark: true },
    ],
  },
];

export default skillGroups;
