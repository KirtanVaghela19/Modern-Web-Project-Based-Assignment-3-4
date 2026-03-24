const researchers = [
  {
    id: "r1",
    name: "Dr. Maya Fernandez",
    institution: "Humber Polytechnic",
    field: "AI Ethics",
    publications: 14,
    collaborations: 6
  },
  {
    id: "r2",
    name: "Prof. Liam Carter",
    institution: "University of Toronto",
    field: "Health Informatics",
    publications: 21,
    collaborations: 11
  },
  {
    id: "r3",
    name: "Sara Mahmood",
    institution: "Toronto Metropolitan University",
    field: "Climate Data Systems",
    publications: 9,
    collaborations: 4
  }
];

const projects = [
  {
    id: "pr1",
    title: "Bias-Resistant Peer Review Signals",
    lead: "Dr. Maya Fernandez",
    status: "Active",
    funding: "$240,000",
    timeline: "Jan 2026 - Dec 2026",
    summary: "A governance-focused research stream exploring transparent scoring signals in academic peer review."
  },
  {
    id: "pr2",
    title: "Community Health Data Exchange",
    lead: "Prof. Liam Carter",
    status: "Review",
    funding: "$410,000",
    timeline: "Mar 2026 - Feb 2027",
    summary: "A secure interoperability initiative for small clinics and community health researchers."
  },
  {
    id: "pr3",
    title: "Urban Climate Sensor Atlas",
    lead: "Sara Mahmood",
    status: "Active",
    funding: "$180,000",
    timeline: "Feb 2026 - Nov 2026",
    summary: "A multi-source data platform for comparing sensor drift across dense urban environments."
  }
];

const papers = [
  {
    id: "p1",
    title: "Transparent Metrics for Human-Centered AI Audits",
    author: "Dr. Maya Fernandez",
    institution: "Humber Polytechnic",
    topic: "AI Ethics",
    status: "Published",
    bookmarks: 38,
    citations: 16,
    year: 2026,
    abstract: "This paper proposes a lightweight metric framework for audit-ready evaluation of AI systems in public service settings."
  },
  {
    id: "p2",
    title: "Designing Safer Clinical Data Flows for Research Teams",
    author: "Prof. Liam Carter",
    institution: "University of Toronto",
    topic: "Health Informatics",
    status: "Under Review",
    bookmarks: 24,
    citations: 7,
    year: 2026,
    abstract: "An applied study on privacy-aware routing and role-based access in collaborative clinical research pipelines."
  },
  {
    id: "p3",
    title: "Measuring Sensor Drift in Neighborhood Climate Networks",
    author: "Sara Mahmood",
    institution: "Toronto Metropolitan University",
    topic: "Climate Data",
    status: "Published",
    bookmarks: 31,
    citations: 12,
    year: 2025,
    abstract: "A comparative evaluation of distributed calibration strategies for urban sensor networks using seasonal drift patterns."
  },
  {
    id: "p4",
    title: "A Survey of Reproducibility Workflows for Student Researchers",
    author: "Noah Singh",
    institution: "York University",
    topic: "Open Science",
    status: "Draft",
    bookmarks: 11,
    citations: 2,
    year: 2026,
    abstract: "A practical review of repository design, dataset packaging, and versioning habits that improve reproducibility."
  }
];

function getOverview() {
  const published = papers.filter((paper) => paper.status === "Published").length;
  const underReview = papers.filter((paper) => paper.status === "Under Review").length;
  const totalBookmarks = papers.reduce((sum, paper) => sum + paper.bookmarks, 0);

  return {
    stats: {
      papers: papers.length,
      projects: projects.length,
      researchers: researchers.length,
      published,
      underReview,
      bookmarks: totalBookmarks
    },
    featuredPaper: papers[0],
    trendingTopics: ["AI Ethics", "Climate Data", "Open Science", "Health Informatics"],
    recentActivity: [
      "Paper submitted by Noah Singh for editorial review.",
      "Urban Climate Sensor Atlas moved into active field validation.",
      "Three new bookmarks added to Transparent Metrics for Human-Centered AI Audits."
    ]
  };
}

function listPapers(topic) {
  if (!topic) {
    return papers;
  }

  const normalized = topic.trim().toLowerCase();
  return papers.filter((paper) => paper.topic.toLowerCase() === normalized);
}

function findPaperById(id) {
  return papers.find((paper) => paper.id === id);
}

function createPaper(input) {
  const paper = {
    id: `p${papers.length + 1}`,
    title: input.title,
    author: input.author,
    institution: input.institution,
    topic: input.topic,
    status: "Under Review",
    bookmarks: 0,
    citations: 0,
    year: new Date().getFullYear(),
    abstract: input.abstract
  };

  papers.unshift(paper);
  return paper;
}

function listProjects() {
  return projects;
}

function listResearchers() {
  return researchers;
}

export {
  getOverview,
  listPapers,
  findPaperById,
  createPaper,
  listProjects,
  listResearchers
};
