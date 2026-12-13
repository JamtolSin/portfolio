export type LocalizedText = {
  ko: string;
  en: string;
};

export interface EducationEntry {
  school: LocalizedText;
  degree: LocalizedText;
  graduation: LocalizedText;
}

export interface LanguageEntry {
  name: LocalizedText;
  level: LocalizedText;
}

export interface CertificationEntry {
  name: LocalizedText;
  date: string;
}

export const profileData = {
  name: "Jaehyun Sin",
  role: {
    ko: "LLM 기반 시스템 및 프로덕션 수준 AI 애플리케이션을 전문으로 하는 AI 서비스 엔지니어",
    en: "AI Service Engineer specializing in LLM-based systems and production-ready AI applications.",
  },
  identity: {
    title: {
      ko: "AI Systems Engineer",
      en: "AI Systems Engineer",
    },
    keywords: ["LLM", "RAG", "Automation"] as const,
  },
  education: [
    {
      school: {
        ko: "아주대학교",
        en: "Ajou University",
      },
      degree: {
        ko: "경영인텔리전스학과 (주전공)\n인공지능융합학과 (복수전공)",
        en: "B.S. in e-Business (Major)\nB.S. in AI Convergence (Double Major)",
      },
      graduation: {
        ko: "2026년 2월 졸업",
        en: "Graduated: February 2026",
      },
    },
  ] as EducationEntry[],
  languages: [
    {
      name: { ko: "한국어", en: "Korean" },
      level: { ko: "원어민", en: "Native" },
    },
    {
      name: { ko: "영어", en: "English" },
      level: { ko: "OPIc IH", en: "OPIc IH" },
    },
    {
      name: { ko: "스페인어", en: "Spanish" },
      level: { ko: "초급", en: "Beginner" },
    },
  ] as LanguageEntry[],
  certifications: [
    {
      name: { ko: "SAP Certified Joule Studio Developer", en: "SAP Certified Joule Studio Developer" },
      date: "2026.12",
    },
    {
      name: { ko: "ADsP (데이터분석 준전문가)", en: "ADsP (Advanced Data Analytics Semi-Professional)" },
      date: "2025.03",
    },
  ] as CertificationEntry[],
  bio: [
    {
      ko: "LLM으로 실제 업무 도구를 만드는 엔지니어입니다.",
      en: "I build work tools with LLMs.",
    },
    {
      ko: "지금은 블루어드 AX 부문 AI 팀에서 일하고,\n그 전에는 임직원용 RAG 챗봇의 검색기와 평가 파이프라인을 만들었습니다.",
      en: "I currently work on the AI team in Blueward's AX division.\nBefore that, I built the retriever and evaluation pipeline for an employee-facing RAG chatbot.",
    },
    {
      ko: "에듀테크 스타트업에서는 교육 콘텐츠 생성과 듣기평가 음원 분할을 자동화했고,\n에너지 스타트업에서는 IoT 센서 데이터 수집 파이프라인을 만들었습니다.",
      en: "At an edtech startup, I automated educational content generation and listening-test audio splitting.\nAt an energy startup, I built an IoT sensor data collection pipeline.",
    },
    {
      ko: "이 자동화로 외주비를 연 약 1,000만 원 줄였습니다.",
      en: "That automation cut outsourcing costs by about KRW 10 million a year.",
    },
  ] as LocalizedText[],
  studyLog: {
    label: {
      ko: "에이전트 엔지니어링 공부 기록",
      en: "Notes on agent engineering",
    },
    links: [
      { label: "velog", key: "velog" },
      { label: "X", key: "x" },
    ],
  },
  currentlySeeking: {
    ko: "AI/ML 엔지니어, LLM 서비스 엔지니어, 데이터 엔지니어 포지션",
    en: "AI/ML Engineer, LLM Service Engineer, or Data Engineer positions",
  },
  focus: {
    ko: "측정 가능한 ROI를 만드는 프로덕션 LLM 서비스와 고도화된 RAG 시스템",
    en: "Production-ready LLM services with measurable ROI and advanced RAG systems",
  },
} as const;

export function t(text: LocalizedText, isKorean: boolean): string {
  return isKorean ? text.ko : text.en;
}
