export const profile = {
  name: 'Alexis Britos Franco',
  title: 'Técnico en Programación | Estudiante de la Lic. en Ciberseguridad',
  github: 'https://github.com/Alexis-Britos',
  linkedin: 'https://www.linkedin.com/in/alexis-britos-451996256',
  email: 'alexisfranco6783@gmail.com',
  photo: 'perfil.jpeg',
  cv: '', // Cuando tengas el CV: 'cv.pdf' (guardar en public/)
};
export const technologies = [
  {name:'JavaScript', short:'JS', area:'Lenguaje'}, {name:'TypeScript',short:'TS',area:'Lenguaje'},
  {name:'React',short:'Re',area:'Frontend'}, {name:'Express',short:'Ex',area:'Backend'},
  {name:'MySQL',short:'SQL',area:'Base de datos'}, {name:'Redis',short:'Rd',area:'Datos y caché'},
  {name:'Docker',short:'Dk',area:'Contenedores'},
];
export type Project = { id:string; name:string; description:string; details:string; technologies:string[]; image?:string; demo?:string; repository?:string };
export const projects: Project[] = [
  {
    id: 'anti-social',
    name: 'Anti-Social MeAnotoUnAmigo',
    description: 'Red social full stack para compartir publicaciones, imágenes e interactuar con otros usuarios.',
    details: 'Proyecto desarrollado en equipo y posteriormente refactorizado. Incluye autenticación, gestión de sesiones con Redis, publicaciones, comentarios, perfiles de usuario, modo claro y oscuro, pruebas automatizadas y despliegue local mediante Docker.',
    technologies: [
      'React',
      'TypeScript',
      'Bootstrap',
      'Node.js',
      'Express',
      'MongoDB',
      'Redis',
      'Docker'
    ],
    repository: 'https://github.com/Alexis-Britos/anti-social-meanotounamigo'
  }
];
