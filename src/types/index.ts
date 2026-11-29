export type ProjectCategory =
  | "ALL"
  | "WEBSITE DEVELOPMENT"
  | "MOBILE APPS"
  | "UI/UX DESIGN"
  | "BRANDING & IDENTITY";

export type ConcreteProjectCategory = Exclude<ProjectCategory, "ALL">;

export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly category: ConcreteProjectCategory;
  readonly location: string;
  readonly year: string;
  readonly client: string;
  readonly summary: string;
  readonly architecturalBrief: string;
  readonly deliverables: readonly string[];
  readonly metrics: readonly ProjectMetric[];
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly blurDataURL: string;
  readonly demoUrl?: string;
}

export interface StatMetric {
  readonly id: string;
  readonly index: string;
  readonly numericTarget: number;
  readonly suffix: string;
  readonly label: string;
  readonly sublabel: string;
}

export type WireframeKind =
  | "web"
  | "mobile"
  | "branding"
  | "uiux";

export interface ServiceItem {
  readonly id: string;
  readonly index: string;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
  readonly specs: readonly string[];
  readonly wireframe: WireframeKind;
  readonly featured?: boolean;
}

export interface PrincipleItem {
  readonly id: string;
  readonly index: string;
  readonly code: string;
  readonly title: string;
  readonly leftHeadline: string;
  readonly leftDescription: string;
  readonly summary: string;
  readonly protocolSteps: readonly string[];
  readonly technicalNote: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly blurDataURL: string;
}

export interface NavItem {
  readonly index: string;
  readonly label: string;
  readonly href: string;
  readonly meta: string;
}

export type ProjectScopeOption =
  | "WEB_DEVELOPMENT"
  | "MOBILE_DEVELOPMENT"
  | "UIUX_DESIGN"
  | "BRANDING_IDENTITY";

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  scope: ProjectScopeOption;
  budget: string;
  message: string;
  websiteHoneypot?: string;
}

export interface ContactApiSuccessResponse {
  readonly ok: true;
  readonly referenceCode: string;
  readonly timestamp: string;
  readonly message: string;
}

export interface ContactApiErrorResponse {
  readonly ok: false;
  readonly error: string;
  readonly fieldErrors?: Readonly<Record<string, string[]>>;
}

export type ContactApiResponse =
  | ContactApiSuccessResponse
  | ContactApiErrorResponse;
