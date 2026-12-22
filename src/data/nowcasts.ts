import ca from "../content/site-copy/ca.json";
import es from "../content/site-copy/es.json";
import en from "../content/site-copy/en.json";

export const nowcastsContent = { ca: ca.nowcasts, es: es.nowcasts, en: en.nowcasts };

export type NowcastPortalId = keyof typeof en.nowcasts.portals;

// The portals on the Daily estimates page, in the order shown. Their names, descriptions and picture
// descriptions are in site-copy (nowcasts.portals). The pictures are screenshots of each portal's map,
// stored in public/nowcasts/ as <id>-600.webp and <id>-1200.webp (1200 × 788 px), without metadata.
// Each portal opens in the reader's language with ?lang=ca|es|en.
export const nowcastPortals: { id: NowcastPortalId; url: string; data: string }[] = [
  { id: "barcelona", url: "https://labs.mosquitoalert.com/barcelona-nowcast/", data: "https://github.com/Mosquito-Alert/barcelona-nowcast-data" },
  { id: "catalonia", url: "https://labs.mosquitoalert.com/catalonia-nowcast/", data: "https://github.com/Mosquito-Alert/catalonia-nowcast-data" },
  { id: "girona", url: "https://labs.mosquitoalert.com/girona-nowcast/", data: "https://github.com/Mosquito-Alert/girona-nowcast-data" },
];

// The E4Warning project's overview of all its nowcasts (in English).
export const e4warningOverviewUrl = "https://e4warning.github.io/vector-risk/";

// The article behind the estimates (submitted, December 2026) and its replication code.
export const nowcastArticle = {
  authors: "Palmer JRB, Eritja R, Sanpera-Calbet I, Montalvo T, Encarnação J, Michaelakis A, Molina I, Bartumeus F",
  title: "Nowcasting, Hindcasting, and Forecasting Urban Vector Mosquitoes for Public Health Decision-Making",
  codeDoi: "10.5281/zenodo.24609858",
};

// Padilla-Pozo et al. 2024, Scientific Reports: H-MIP's work on sampling bias in citizen science.
export const samplingBiasDoi = "10.1038/s41598-024-73416-6";
