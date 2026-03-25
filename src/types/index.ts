export type DeadApi = {
  name: string;
  slug: string;
  companySlug: string;
  description: string;
  category: string;
  bornDate: string | null;
  diedDate: string;
  announcedDate: string | null;
  deathCause: string;
  deathDescription: string;
  officialNoticeUrl: string | null;
  estimatedApps: number;
  knownAppsKilled: string[];
  severityScore: number;
  gravestoneType: string;
  epitaph: string;
};
