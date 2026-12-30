export interface ProjectImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProjectResult {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  results: ProjectResult[];
  /** Solo se muestra si existe: nunca inventes un testimonio. */
  testimonial?: Testimonial;
  url: string;
  screenshots: {
    desktop: ProjectImage;
    mobile: ProjectImage;
  };
}
