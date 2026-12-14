// All 25 credentials from the LinkedIn export, plus the 9 certificate images
// that the media pipeline renders. English copy.

export type Certificate = {
  title: string;
  issuer?: string;
  year?: string;
  /** Certificate image id in media.generated.json, when one exists. */
  imageId?: string;
};

/** The nine certificate images available in public/certificates. */
export const certificateImages: { id: string; label: string }[] = [
  { id: "cert-python", label: "Python" },
  { id: "cert-intro-programming", label: "Intro to Programming" },
  { id: "cert-ideanation", label: "IDEANATION 2024" },
  { id: "cert-main", label: "Course Certificate" },
  { id: "cert-design-1", label: "Design Certificate I" },
  { id: "cert-design-2", label: "Design Certificate II" },
  { id: "cert-design-3", label: "Design Certificate III" },
  { id: "cert-design-4", label: "Design Certificate IV" },
  { id: "cert-photo", label: "Photography" },
];

/** Full structured list (25 entries from the LinkedIn profile). */
export const certificates: Certificate[] = [
  { title: "Data Analysis with Python", imageId: "cert-python" },
  { title: "Intro to Programming", imageId: "cert-intro-programming" },
  { title: "SAP Certified Course: SCM600", issuer: "Business Processes in Sales Order Management" },
  { title: "Data Visualization with Python" },
  { title: "Applied Data Science with Python, Level 2" },
  { title: "Python 101" },
  { title: "Tournament Participant, Mobile Legends Find IT! 2022" },
  { title: "Participant, Leucreation Design", imageId: "cert-design-1" },
  { title: "Participant, IDEANATION 2024", imageId: "cert-ideanation" },
  { title: "Adobe Photoshop Workshop", imageId: "cert-main" },
  { title: "Participant, Chinese Culture Games 2022" },
  { title: "Webinar Marketing Properti" },
  { title: "International Property Business Plan Competition 2025", issuer: "Imagine Losing To Us" },
  { title: "Lomba TikTok", issuer: "STIKES Nani Hasanuddin" },
  { title: "RAMYEON Design Certificate", imageId: "cert-design-2" },
  { title: "Participation Certificate", imageId: "cert-design-3" },
  { title: "Design Workshop Certificate", imageId: "cert-design-4" },
  { title: "Photography Certificate", imageId: "cert-photo" },
  { title: "Best 1st Certificate" },
  { title: "Mewarnai Competition Participant" },
  { title: "Student Mentor Certificate" },
  { title: "ISB Community Certificate" },
  { title: "Ohanami Festival DoP Certificate" },
  { title: "Rally Raise Volunteer Certificate" },
  { title: "Pickyourstyle Exhibition Certificate" },
];
