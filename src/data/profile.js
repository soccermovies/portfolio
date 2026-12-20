import portfolio from './portfolio.json';

export const {
  nombre,
  correo,
  ubicacion,
  especialidad,
  redes,
  biografia,
} = portfolio.profile;

export const primerNombre = nombre.split(' ')[0];
export const apellido = nombre.split(' ').at(-1) ?? primerNombre;
export const skills = portfolio.skills;
export const experiences = portfolio.experiences;
export const education = portfolio.education;
