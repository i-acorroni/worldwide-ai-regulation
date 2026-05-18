export type InstrumentType =
  | "law"
  | "regulation"
  | "executive_order"
  | "framework"
  | "guidance"
  | "bill"
  | "other";

export type RegulationStatus =
  | "in_force"
  | "enacted"
  | "proposed"
  | "draft"
  | "repealed"
  | "unknown";

export type SourceType = "official" | "secondary_tracker" | "manual_review";

export type AIRegulation = {
  id: string;
  country: string;
  isoCode: string;
  region: string;
  latitude: number;
  longitude: number;
  regulationName: string;
  instrumentType: InstrumentType;
  status: RegulationStatus;
  dateAdopted?: string;
  dateInForce?: string;
  overview: string;
  originalUrl: string;
  sourceUrl?: string;
  sourceType: SourceType;
  lastVerified: string;
};

// Verified starter records for the MVP. This dataset is intentionally small and
// non-comprehensive; replace or extend it only after reviewing current primary
// legal sources. This app is not legal advice.
export const regulations: AIRegulation[] = [
  {
    id: "eu-ai-act-2024",
    country: "European Union",
    isoCode: "EU",
    region: "Europe",
    latitude: 50.8503,
    longitude: 4.3517,
    regulationName:
      "Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence",
    instrumentType: "law",
    status: "in_force",
    dateAdopted: "2024-06-13",
    dateInForce: "2024-08-01",
    overview:
      "The EU AI Act establishes a risk-based framework for AI systems, including prohibitions, obligations for high-risk systems, transparency duties, and phased compliance dates.",
    originalUrl:
      "https://eur-lex.europa.eu/legal-content/en/LSU/?uri=CELEX%3A32024R1689",
    sourceUrl:
      "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
    sourceType: "official",
    lastVerified: "2026-05-18",
  },
  {
    id: "china-generative-ai-measures-2023",
    country: "China",
    isoCode: "CN",
    region: "Asia-Pacific",
    latitude: 39.9042,
    longitude: 116.4074,
    regulationName:
      "Interim Measures for the Management of Generative Artificial Intelligence Services",
    instrumentType: "regulation",
    status: "in_force",
    dateAdopted: "2023-07-10",
    dateInForce: "2023-08-15",
    overview:
      "The interim measures govern providers of generative AI services offered to the public in China, including requirements related to content, training data, security, and user protections.",
    originalUrl:
      "https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm",
    sourceUrl:
      "https://english.www.gov.cn/news/202307/13/content_WS64aff5b3c6d0868f4e8ddc01.html",
    sourceType: "official",
    lastVerified: "2026-05-18",
  },
  {
    id: "us-eo-14179-2025",
    country: "United States",
    isoCode: "US",
    region: "Americas",
    latitude: 38.9072,
    longitude: -77.0369,
    regulationName:
      "Executive Order 14179, Removing Barriers to American Leadership in Artificial Intelligence",
    instrumentType: "executive_order",
    status: "enacted",
    dateAdopted: "2025-01-23",
    dateInForce: "2025-01-23",
    overview:
      "The executive order directs federal policy toward removing barriers to AI leadership, including an AI action plan and review of prior federal AI actions.",
    originalUrl:
      "https://www.federalregister.gov/documents/2025/01/31/2025-02172/removing-barriers-to-american-leadership-in-artificial-intelligence",
    sourceUrl:
      "https://www.whitehouse.gov/presidential-actions/2025/01/removing-barriers-to-american-leadership-in-artificial-intelligence/",
    sourceType: "official",
    lastVerified: "2026-05-18",
  },
  {
    id: "south-korea-ai-basic-act-2025",
    country: "South Korea",
    isoCode: "KR",
    region: "Asia-Pacific",
    latitude: 37.5665,
    longitude: 126.978,
    regulationName:
      "Act on the Development of Artificial Intelligence and Establishment of Trust",
    instrumentType: "law",
    status: "in_force",
    dateAdopted: "2025-01-21",
    dateInForce: "2026-01-22",
    overview:
      "South Korea's AI framework law establishes national AI policy foundations and trust measures, including obligations connected to high-impact AI systems.",
    originalUrl: "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=268543",
    sourceUrl:
      "https://www.korea.net/NewsFocus/policies/view?articleId=286183",
    sourceType: "official",
    lastVerified: "2026-05-18",
  },
  {
    id: "brazil-pl-2338-2023",
    country: "Brazil",
    isoCode: "BR",
    region: "Americas",
    latitude: -15.7939,
    longitude: -47.8828,
    regulationName: "Projeto de Lei n. 2338, de 2023",
    instrumentType: "bill",
    status: "proposed",
    overview:
      "Brazil's AI bill proposes a national legal framework for artificial intelligence, including rights, risk governance, and institutional oversight provisions.",
    originalUrl:
      "https://www25.senado.leg.br/web/atividade/materias/-/materia/157233",
    sourceType: "official",
    lastVerified: "2026-05-18",
  },
  {
    id: "uk-pro-innovation-ai-framework-2023",
    country: "United Kingdom",
    isoCode: "GB",
    region: "Europe",
    latitude: 51.5072,
    longitude: -0.1276,
    regulationName: "AI regulation: a pro-innovation approach",
    instrumentType: "framework",
    status: "enacted",
    dateAdopted: "2023-03-29",
    overview:
      "The UK policy paper sets out a non-statutory, principles-based approach to AI regulation, coordinated through existing sector regulators.",
    originalUrl:
      "https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach",
    sourceType: "official",
    lastVerified: "2026-05-18",
  },
  {
    id: "singapore-model-ai-governance-framework-2020",
    country: "Singapore",
    isoCode: "SG",
    region: "Asia-Pacific",
    latitude: 1.3521,
    longitude: 103.8198,
    regulationName: "Model AI Governance Framework, Second Edition",
    instrumentType: "framework",
    status: "enacted",
    dateAdopted: "2020-01-21",
    overview:
      "Singapore's voluntary model framework gives organizations implementation guidance for responsible AI governance, including internal governance, operations, and stakeholder communication.",
    originalUrl:
      "https://www.pdpc.gov.sg/Help-and-Resources/2020/01/Model-AI-Governance-Framework",
    sourceUrl:
      "https://www.imda.gov.sg/About-IMDA/Emerging-Technologies-and-Research/Artificial-Intelligence",
    sourceType: "official",
    lastVerified: "2026-05-18",
  },
];
