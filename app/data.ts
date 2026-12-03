// Todo el contenido del portafolio vive aquí: edita este archivo para actualizarlo.

import type { StaticImageData } from "next/image";
import ibarraMovil from "@/public/img/ibarra-movil.jpg";
import cotaCity from "@/public/img/cota-city.jpg";

export const perfil = {
  nombre: "Alexander Véliz",
  rol: "Desarrollador Full Stack",
  base: "Ibarra, Ecuador",
  formacion: "Ingeniería en Software, Universidad Técnica del Norte (2023)",
  formacionCorta: "Ingeniería en Software, UTN",
  email: "alexpaulveliz12@gmail.com",
  linkedin: "https://www.linkedin.com/in/alexander-v%C3%A9liz-917538227/",
  github: "https://github.com/aveliz12",
};

export const stack = {
  web: ["Angular", "React", "Next.js"],
  movil: ["Flutter"],
  backend: ["Django", "Node.js", "GraphQL"],
};

export type AppCliente = {
  nombre: string;
  cliente: string;
  rol: string;
  periodo: string;
  stack: string[];
  descripcion: string;
  imagen: StaticImageData;
  alt: string;
};

export const appsClientes: AppCliente[] = [
  {
    nombre: "Ibarra Móvil",
    cliente: "Municipio de Ibarra",
    rol: "Desarrollador front end",
    periodo: "2022 – 2023",
    stack: ["Flutter", "SCRUM"],
    descripcion:
      "La app del municipio para hacer trámites en línea, pagar impuestos y seguir el estado de cada solicitud, además de consultar eventos culturales y turísticos de la ciudad. Trabajé en el frontend móvil dentro de un equipo SCRUM.",
    imagen: ibarraMovil,
    alt: "Cinco pantallas de Ibarra Móvil: inicio, módulo de trámites, categorías, nuevo trámite y estados del trámite",
  },
  {
    nombre: "Cota City FC",
    cliente: "Escuela de fútbol Cota City FC",
    rol: "App móvil y backend",
    periodo: "2023 – 2024",
    stack: ["Flutter", "Node.js", "GraphQL", "MongoDB"],
    descripcion:
      "Los profesores inscriben a los jugadores por categoría y edad, y publican horarios, eventos y logros de la escuela. Las familias consultan todo desde el teléfono y contactan a la escuela por sus redes. Hice la app y su API.",
    imagen: cotaCity,
    alt: "Cuatro pantallas de Cota City FC: portada, inicio de sesión, inicio con eventos y logros, y lista de eventos",
  },
];

export type Etapa = {
  periodo: string;
  puesto: string;
  lugar: string;
  detalle: string;
  stack: string[];
};

// Orden cronológico inverso: lo más reciente primero.
export const experiencia: Etapa[] = [
  {
    periodo: "2024 – hoy",
    puesto: "Desarrollador full stack",
    lugar: "Megabahia",
    detalle:
      "Desarrollo y mantengo plataformas financieras: Big Puntos, un sistema de recompensas para personas, comercios y financieras; Global RedPyme, crédito y pagos para cooperativas e instituciones financieras; y Vittoria.",
    stack: ["Angular", "Django REST", "Celery", "AWS", "MongoDB"],
  },
  {
    periodo: "2023 – 2024",
    puesto: "App móvil y backend",
    lugar: "Cota City FC",
    detalle: "Construí la app de la escuela de fútbol y su API GraphQL.",
    stack: ["Flutter", "Node.js", "GraphQL"],
  },
  {
    periodo: "2022 – 2023",
    puesto: "Desarrollador front end",
    lugar: "Municipio de Ibarra",
    detalle: "Frontend móvil de Ibarra Móvil, la app de trámites municipales.",
    stack: ["Flutter", "SCRUM"],
  },
  {
    periodo: "2022 – 2023",
    puesto: "Tesis de grado",
    lugar: "Universidad Técnica del Norte",
    detalle:
      "Construí envoltorios GraphQL sobre las APIs REST de Twitch y Spotify y evalué su calidad con la norma ISO/IEC 25023.",
    stack: ["Node.js", "GraphQL", "Apollo"],
  },
  {
    periodo: "2022",
    puesto: "Prácticas preprofesionales",
    lugar: "PLUS Servicios Tecnológicos",
    detalle: "Desarrollo y mantenimiento de una aplicación web administrativa.",
    stack: ["Angular"],
  },
];

export type Repo = {
  nombre: string;
  descripcion: string;
  stack: string[];
  enlaces: { texto: string; url: string }[];
};

export const repos: Repo[] = [
  {
    nombre: "CRM de ventas",
    descripcion:
      "Gestión de clientes, productos y pedidos, con gráficas de mejores clientes y vendedores. API con autenticación JWT.",
    stack: ["Next.js", "Apollo", "GraphQL", "MongoDB"],
    enlaces: [
      { texto: "Frontend", url: "https://github.com/aveliz12/crm_frontend" },
      { texto: "Backend", url: "https://github.com/aveliz12/crmgraphql_backend" },
    ],
  },
  {
    nombre: "GraphQL para Twitch",
    descripcion:
      "Una capa GraphQL sobre la API REST de Twitch, para pedir solo los datos necesarios en una sola consulta. Parte de mi tesis.",
    stack: ["Node.js", "Apollo Server", "GraphQL"],
    enlaces: [
      { texto: "Código", url: "https://github.com/aveliz12/envoltorio_graphql_twitch" },
    ],
  },
  {
    nombre: "Multi Quiz",
    descripcion: "App de cuestionarios con inicio de sesión.",
    stack: ["Next.js", "Firebase", "Bootstrap"],
    enlaces: [
      { texto: "Probar la demo", url: "https://multi-quiz-three.vercel.app" },
      { texto: "Código", url: "https://github.com/aveliz12/multi_quiz" },
    ],
  },
];
