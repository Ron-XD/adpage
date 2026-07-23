import { employmentTypes, jobCategories, jobs } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import type { Job, JobFilters } from "@/lib/types";

const PAGE_SIZE = 6;

export const JOB_SUBCATEGORIES = [
  "limpieza",
  "cocina",
  "montacarga",
  "camarera",
  "almacen",
  "anfitriona",
  "portero",
  "hotel",
] as const;

export type JobSubcategory = (typeof JOB_SUBCATEGORIES)[number];

const jobSubcategoryBySlug: Record<string, JobSubcategory> = {
  "necesitamos-empleada-domestica-lunes-viernes": "limpieza",
  "se-solicita-encargada-tienda": "anfitriona",
  "se-solicita-camarera-part-time-full-time": "camarera",
  "personal-limpieza-oficinas": "limpieza",
  "personal-para-hoteles": "hotel",
  "solicitamos-personal-para-almacen": "almacen",
  "auxiliar-limpieza-clinicas": "limpieza",
  "operario-carga-descarga": "montacarga",
  "cajero-supermercado": "anfitriona",
  "atencion-cliente-call-center-operativo": "anfitriona",
  "mozo-restaurante-turno-noche": "camarera",
  "auxiliar-cocina-comedor-empresarial": "cocina",
  "reponedor-gondolas-supermercado": "anfitriona",
  "recepcionista-hotel-sin-experiencia": "hotel",
  "limpieza-condominios-manana": "limpieza",
  "picker-preparador-pedidos": "almacen",
  "auxiliar-lavanderia-hotel": "hotel",
  "vendedor-piso-tienda": "anfitriona",
  "portero-control-acceso-turno-dia": "portero",
  "auxiliar-bodega-sin-experiencia": "almacen",
  "housekeeping-cuartos-hotel": "hotel",
  "operario-embalaje-productos": "montacarga",
  "asistente-limpieza-colegios": "limpieza",
  "anfitrion-atencion-clientes-tienda": "anfitriona",
  "auxiliar-recepcion-edificio-corporativo": "portero",
  "auxiliar-minimarket-turno-tarde": "anfitriona",
  "ayudante-cocina-hotel-turistico": "cocina",
  "operador-montacarga-basico": "montacarga",
  "personal-aseo-centro-comercial": "limpieza",
  "asistente-servicio-habitaciones": "hotel",
  "auxiliar-limpieza-clinica-dental-noche": "limpieza",
  "operador-picking-almacen-ecommerce": "almacen",
  "camarera-cafeteria-turno-manana": "camarera",
  "portero-condominio-turno-noche": "portero",
  "recepcionista-hostal-zona-centro": "hotel",
  "ayudante-cocina-restaurante-ejecutivo": "cocina",
  "operario-montacarga-patio-logistico": "montacarga",
  "personal-aseo-universidad-privada": "limpieza",
  "anfitriona-tienda-departamental": "anfitriona",
  "auxiliar-bodega-despacho-rapido": "almacen",
  "housekeeping-hotel-ejecutivo": "hotel",
  "mozo-salon-eventos-corporativos": "camarera",
  "operador-carga-centro-distribucion": "montacarga",
  "personal-limpieza-gimnasio": "limpieza",
  "portero-recepcion-torre-empresarial": "portero",
  "auxiliar-cocina-cafeteria-escolar": "cocina",
  "cajero-multifuncional-minimarket": "anfitriona",
  "asistente-habitaciones-apart-hotel": "hotel",
  "picker-pedidos-turno-tarde": "almacen",
  "anfitrion-servicio-cliente-supermercado": "anfitriona",
  "ayudante-obra-construccion": "almacen",
  "anfitriona-eventos-corporativos": "anfitriona",
  "vigilante-colegio-turno-noche": "portero",
  "vigilante-entidad-bancaria-turno-manana": "portero",
};

const customImageBySlug: Record<string, string> = {
  "necesitamos-empleada-domestica-lunes-viernes": "/jobs/empleada-domestica-v2.webp",
  "auxiliar-minimarket-turno-tarde": "/jobs/auxiliar-minimarket.webp",
  "ayudante-cocina-hotel-turistico": "/jobs/ayudante-cocina.webp",
  "se-solicita-encargada-tienda": "/jobs/encargada-tienda.webp",
  "operador-montacarga-basico": "/jobs/operador-montacarga.webp",
  "se-solicita-camarera-part-time-full-time": "/jobs/camarera-part-time.webp",
  "personal-aseo-centro-comercial": "/jobs/limpieza-centro-comercial.webp",
  "personal-limpieza-oficinas": "/jobs/limpieza-oficinas.webp",
  "asistente-servicio-habitaciones": "/jobs/servicio-habitaciones.webp",
  "personal-para-hoteles": "/jobs/personal-hoteles.webp",
  "auxiliar-limpieza-clinica-dental-noche": "/jobs/auxiliar-limpieza-clinica-dental-noche.webp",
  "solicitamos-personal-para-almacen": "/jobs/personal-para-almacen-.webp",
  "operador-picking-almacen-ecommerce": "/jobs/operador-picking-almacen-ecommerce.webp",
  "auxiliar-limpieza-clinicas": "/jobs/auxiliar-limpieza-clinicas.webp",
  "camarera-cafeteria-turno-manana": "/jobs/camarera-cafeteria-turno-manana.webp",
  "operario-carga-descarga": "/jobs/operario-carga-descarga-.webp",
  "anfitrion-servicio-cliente-supermercado": "/jobs/anfitrion-servicio-cliente-supermercado.webp",
  "picker-pedidos-turno-tarde": "/jobs/picker-pedidos -turno-tarde-.webp",
  "asistente-habitaciones-apart-hotel": "/jobs/asistente-habitaciones-apart-hotel.webp",
  "cajero-multifuncional-minimarket": "/jobs/cajero-multifuncional-minimarket.webp",
  "auxiliar-cocina-cafeteria-escolar": "/jobs/auxiliar-cocina-cafeteria-escolar.webp",
  "portero-recepcion-torre-empresarial": "/jobs/portero-recepcion-torre-empresarial.webp",
  "personal-limpieza-gimnasio": "/jobs/personal-limpieza-gimnasio.webp",
  "operador-carga-centro-distribucion": "/jobs/operador-carga-centro-distribucion.webp",
  "mozo-salon-eventos-corporativos": "/jobs/mozo-salon-eventos-corporativos.webp",
  "housekeeping-hotel-ejecutivo": "/jobs/housekeeping-hotel-ejecutivo.webp",
  "auxiliar-bodega-despacho-rapido": "/jobs/auxiliar-bodega-despacho-rapido.webp",
  "anfitriona-tienda-departamental": "/jobs/anfitriona-tienda-departamental.webp",
  "personal-aseo-universidad-privada": "/jobs/personal-aseo-universidad-privada.webp",
  "operario-montacarga-patio-logistico": "/jobs/operario-montacarga-patio-logistico.webp",
  "ayudante-cocina-restaurante-ejecutivo": "/jobs/ayudante-cocina-restaurante-ejecutivo.webp",
  "recepcionista-hostal-zona-centro": "/jobs/recepcionista-hostal-zona-centro.webp",
  "portero-condominio-turno-noche": "/jobs/portero-condominio-turno-noche.webp",
  "auxiliar-recepcion-edificio-corporativo": "/jobs/auxiliar-recepcion-edificio-corporativo.webp",
  "anfitrion-atencion-clientes-tienda": "/jobs/anfitriona-atencion-cliente-tienda.webp",
  "asistente-limpieza-colegios": "/jobs/asistente-limpieza-colegios.webp",
  "operario-embalaje-productos": "/jobs/operario-embalaje-productos.webp",
  "housekeeping-cuartos-hotel": "/jobs/housekeeping-cuartos-hotel.webp",
  "auxiliar-bodega-sin-experiencia": "/jobs/auxiliar-bodega-sin-experiencia.webp",
  "portero-control-acceso-turno-dia": "/jobs/portero-control-acceso-turno-dia.webp",
  "vendedor-piso-tienda": "/jobs/vendedora-piso-tienda.webp",
  "auxiliar-lavanderia-hotel": "/jobs/auxiliar-lavanderia-hotel.webp",
  "picker-preparador-pedidos": "/jobs/picker-preparador-pedidos.webp",
  "limpieza-condominios-manana": "/jobs/personal-limpieza-condominios-manana.webp",
  "recepcionista-hotel-sin-experiencia": "/jobs/recepcionista-hotel-sin-experiencia.webp",
  "reponedor-gondolas-supermercado": "/jobs/reponedora-gondolas-supermercado-.webp",
  "auxiliar-cocina-comedor-empresarial": "/jobs/auxiliar-cocina-comedor-empresarial.webp",
  "mozo-restaurante-turno-noche": "/jobs/mozo-restaurante-turno-noche.webp",
  "atencion-cliente-call-center-operativo": "/jobs/atencion-al-cliente-call-center-operativo.webp",
  "cajero-supermercado": "/jobs/cajera-para-supermercado-.webp",
  "ayudante-obra-construccion": "/jobs/ayudante-obra-construccion.webp",
  "anfitriona-eventos-corporativos": "/jobs/anfitriona-eventos-corporativos.webp",
  "vigilante-colegio-turno-noche": "/jobs/vigilante-colegio-turno-noche.webp",
  "vigilante-entidad-bancaria-turno-manana": "/jobs/vigilante-entidad-bancaria-turno-manana.webp",

};

const customImageAltBySlug: Record<string, string> = {};

export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function classifyJobSubcategory(job: Job): JobSubcategory {
  return jobSubcategoryBySlug[job.slug] ?? "limpieza";
}

function expandQueryTerms(queryText: string) {
  const baseTerms = normalize(queryText)
    .split(/\s+/)
    .filter((term) => term.length > 1);

  const expanded = new Set<string>(baseTerms);

  for (const term of baseTerms) {
    if (term.startsWith("emplead")) {
      expanded.add("empleada");
      expanded.add("empleado");
      expanded.add("empleo");
      expanded.add("trabajo");
      expanded.add("vacante");
    }

    if (term.startsWith("trabaj")) {
      expanded.add("empleo");
      expanded.add("vacante");
      expanded.add("job");
      expanded.add("work");
    }

    if (term.startsWith("job") || term.startsWith("work")) {
      expanded.add("empleo");
      expanded.add("vacante");
      expanded.add("trabajo");
    }

    if (term.startsWith("clean")) {
      expanded.add("limpieza");
      expanded.add("aseo");
    }

    if (term.startsWith("warehouse") || term.startsWith("store")) {
      expanded.add("almacen");
      expanded.add("bodega");
      expanded.add("logistica");
    }

    if (term.startsWith("limpi")) {
      expanded.add("aseo");
      expanded.add("mantenimiento");
    }

    if (term.startsWith("almacen") || term.startsWith("bodega")) {
      expanded.add("logistica");
      expanded.add("picker");
      expanded.add("despacho");
    }

    if (term.startsWith("montacarga")) {
      expanded.add("logistica");
      expanded.add("carga");
      expanded.add("descarga");
      expanded.add("bodega");
      expanded.add("almacen");
    }

    if (term.startsWith("anfitrion")) {
      expanded.add("recepcionista");
      expanded.add("atencion");
      expanded.add("cliente");
      expanded.add("hotel");
      expanded.add("hoteleria");
    }

    if (term.startsWith("hotel")) {
      expanded.add("hoteleria");
      expanded.add("recepcionista");
      expanded.add("housekeeping");
      expanded.add("camarera");
    }

    if (term.startsWith("cocina")) {
      expanded.add("auxiliar");
      expanded.add("comedor");
      expanded.add("restaurante");
    }

    if (term.startsWith("portero")) {
      expanded.add("acceso");
      expanded.add("vigilancia");
      expanded.add("control");
    }

    if (term.startsWith("camarera")) {
      expanded.add("mozo");
      expanded.add("mesas");
      expanded.add("salon");
      expanded.add("hoteleria");
    }

    if (term.endsWith("s") && term.length > 3) {
      expanded.add(term.slice(0, -1));
    }
  }

  return Array.from(expanded);
}

function localizeJob(job: Job, lang: Lang): Job {
  if (lang !== "en") {
    return job;
  }

  return {
    ...job,
    title: job.titleEn,
    summary: job.summaryEn,
    description: job.descriptionEn,
    intro: job.introEn,
    mainResponsibilities: job.mainResponsibilitiesEn,
    workdayAndConditions: job.workdayAndConditionsEn,
    applicationRecommendations: job.applicationRecommendationsEn,
    keyTakeaways: job.keyTakeawaysEn,
    requirements: job.requirementsEn,
    benefits: job.benefitsEn,
    category: job.categoryEn as Job["category"],
    employmentType: job.employmentTypeEn as Job["employmentType"],
  };
}

export function getFeaturedJobs(limit = 4, lang: Lang = "es") {
  return jobs.filter((job) => job.featured).slice(0, limit).map((job) => localizeJob(job, lang));
}

export function getJobBySlug(slug: string, lang: Lang = "es") {
  const found = jobs.find((job) => job.slug === slug);
  return found ? localizeJob(found, lang) : undefined;
}

export function getAllJobs(lang: Lang = "es") {
  return [...jobs].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1)).map((job) => localizeJob(job, lang));
}

export function getFilterOptions() {
  const uniqueCities = Array.from(new Set(jobs.map((job) => job.city))).sort();
  return {
    categories: jobCategories,
    cities: uniqueCities,
    types: employmentTypes,
  };
}

export function filterJobs(filters: JobFilters, lang: Lang = "es"): Job[] {
  const all = getAllJobs(lang);
  const query = filters.query ?? "";
  const queryTerms = expandQueryTerms(query);
  const city = normalize(filters.city ?? "");
  const category = normalize(filters.category ?? "");
  const type = normalize(filters.type ?? "");
  const subcategory = normalize(filters.subcategory ?? "");

  return all.filter((job) => {
    const haystack = normalize(
      [
        job.title,
        job.company,
        job.summary,
        job.description,
        job.category,
        job.location,
        job.city,
        job.employmentType,
        ...job.requirements,
        ...job.benefits,
      ].join(" "),
    );

    const matchesQuery =
      !queryTerms.length || queryTerms.some((term) => haystack.includes(term));
    const matchesCity = !city || normalize(job.city) === city;
    const matchesCategory = !category || normalize(job.category) === category;
    const matchesType = !type || normalize(job.employmentType) === type;
    const matchesSubcategory = !subcategory || classifyJobSubcategory(job) === subcategory;

    return matchesQuery && matchesCity && matchesCategory && matchesType && matchesSubcategory;
  });
}

export function paginateJobs(jobList: Job[], pageInput?: string) {
  const total = jobList.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(Math.max(Number(pageInput) || 1, 1), totalPages);

  const start = (currentPage - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  return {
    items: jobList.slice(start, end),
    pagination: {
      currentPage,
      totalPages,
      total,
      pageSize: PAGE_SIZE,
    },
  };
}

export function getCategoryStats() {
  return jobCategories.map((category) => ({
    category,
    total: jobs.filter((job) => job.category === category).length,
  }));
}

export function formatDate(dateString: string, lang: Lang = "es") {
  const formatter = new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return formatter.format(new Date(dateString));
}

function getSeoImageBySlug(job: Job) {
  return `/jobs/${job.slug}.jpg`;
}

export function getJobImageSrc(job: Job) {
  return customImageBySlug[job.slug] ?? getSeoImageBySlug(job);
}

export function getJobImageAlt(job: Job, lang: Lang = "es") {
  const customAlt = customImageAltBySlug[job.slug];
  if (customAlt) {
    return customAlt;
  }

  if (lang === "en") {
    return `${job.title} at ${job.company} in ${job.city} (${job.employmentType}) - job opportunity`;
  }

  return `oferta de empleo: ${job.title} en ${job.company}, ${job.city} (${job.employmentType})`;
}
