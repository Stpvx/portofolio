// Profile content derived from docs/LINKEDIN_PROFILE.md (the user's LinkedIn PDF export).
// 100% English copy.

export type Experience = {
  role: string;
  org: string;
  period: string;
  summary: string;
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  note?: string;
};

export type Honor = {
  title: string;
  issuer: string;
  year?: string;
};

export type Credential = {
  title: string;
  issuer?: string;
  year?: string;
};

export const profile = {
  name: "Stephen Jonathan Onggowarsito",
  headline:
    "Creative Technologist | Undergraduate ISB Student & Student Mentor at Universitas Ciputra Surabaya",
  positioning:
    "Multidisciplinary Creative Technologist bridging front-end engineering, data, visual direction and brand building.",
  location: "Surabaya, East Java, Indonesia",
  email: "stephjonathan02@gmail.com",
  linkedin: "https://www.linkedin.com/in/stephen-jonathan-onggowarsito-4a64a838a",
  about:
    "I build at the intersection of engineering and visual craft. As an Information Systems for Business undergraduate and student mentor at Universitas Ciputra Surabaya, I turn ideas into practical experiments: shipped projects in Python, JavaScript, PHP with Laravel, CSS and SQL, system design in Figma, Penpot and PowerDesigner, and data work across Looker Studio and BigQuery. Away from the editor I direct photography, edit film, design brand identities and run Ntapzup, an independent streetwear label. The through-line: ideas that move people, executed end to end.",
  experience: [
    {
      role: "Freelance Photographer, Graphic Designer & Video Editor",
      org: "Freelance",
      period: "Oct 2023 - Present",
      summary:
        "Word-of-mouth clients: product photography, poster design and short-form video, delivered end to end.",
    },
    {
      role: "Founder",
      org: "Ntapzup",
      period: "Feb 2021 - Present",
      summary:
        "Independent streetwear label on Shopee: screen-printed tees and an online yard sale, covering every role from design to sales.",
    },
    {
      role: "Content Creator",
      org: "Stpvx142 (YouTube & TikTok)",
      period: "Jul 2021 - Present",
      summary:
        "Animation content since 2021, TikTok live-streaming, and YouTube live sessions since mid-2024.",
    },
    {
      role: "PDD Division Committee",
      org: "Beyond Business Plan 2025, Universitas Ciputra",
      period: "Dec 2025 - May 2026",
      summary:
        "Behind-the-scenes documentation, presentation decks and visual templates for the competition.",
    },
    {
      role: "Student Mentor",
      org: "Mentoring Department, Universitas Ciputra",
      period: "Jul 2025 - May 2026",
      summary:
        "Guided a first-year cohort through sessions and personal mentoring; SLDR/SLDC trained.",
    },
    {
      role: "O-Week Committee",
      org: "Advice and Mentoring Division, Universitas Ciputra",
      period: "Jul 2025 - Aug 2025",
      summary:
        "Ran mentoring sessions and orientation activities for incoming students.",
    },
    {
      role: "Director of Photography",
      org: "PDD Division, Ohanami Festival",
      period: "Nov 2024 - May 2025",
      summary:
        "Designed camera angles for the intro film and documented both event days.",
    },
    {
      role: "Volunteer Committee",
      org: "Rally Raise Accounting",
      period: "Oct 2024 - Nov 2024",
      summary:
        "Operated a station and briefed participant groups on rules and flow.",
    },
    {
      role: "Exhibition Crew & Brand Model",
      org: "Pickyourstyle.ind",
      period: "Oct 2022 - Dec 2024",
      summary:
        "Five exhibitions across Surabaya and Jakarta: leather-jacket inventory, styling and modeling.",
    },
  ],
  education: [
    {
      school: "Universitas Ciputra Surabaya",
      degree: "Bachelor of Technology, Information Systems for Business",
      period: "Sep 2024 - Sep 2028",
      note: "Student Mentor, Mentoring Department",
    },
    {
      school: "SMA Kristen Gloria 1",
      degree: "Social Sciences",
      period: "Jul 2021 - Jun 2024",
    },
  ],
  honors: [
    {
      title: "Best Winner, Applied Math Expo 2024",
      issuer: "InveSphere · Applied Mathematics, First Semester",
      year: "2024",
    },
    {
      title: "2nd Place, Dean's Cup Photography Competition",
      issuer: "SIFT · Dean's Cup",
      year: "2024",
    },
    {
      title: "Student Mentor, Leadership and Development Retreat and Camp",
      issuer: "Mentoring Department, Batch 2",
    },
  ],
  certifications: [
    { title: "Data Analysis with Python" },
    { title: "SAP Certified Course: SCM600", issuer: "Business Processes in Sales Order Management" },
    { title: "Tournament Participant, Mobile Legends Find IT! 2022" },
    { title: "Participant, Leucreation" },
    { title: "Adobe Photoshop Workshop" },
    { title: "Participant, Chinese Culture Games 2022" },
  ],
  stack: {
    engineering: ["JavaScript", "TypeScript", "Python", "PHP", "Laravel", "CSS", "SQL", "BigQuery", "Looker Studio", "Figma", "Penpot", "PowerDesigner"],
    creative: ["Adobe Photoshop", "Premiere Pro", "After Effects", "Illustrator", "Topaz AI", "FlowFrames"],
    practices: ["Brand Identity", "Art Direction", "Photography", "Retouching", "Motion Graphics", "UI/UX", "Data Analysis"],
  },
};

export type Profile = typeof profile;

