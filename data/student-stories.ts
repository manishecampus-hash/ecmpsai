// Video stories for the home page "What Our Students Say" section.
// For now these are the five eCampus counsellors, with their own photos and videos
// (all on Bunny CDN, see MEDIA_BASE below). Student stories can be added back to this list later.

export type StudentStoryTag = { emoji: string; label: string };

export type StudentStoryT = {
  id: string;
  name: string;
  program: string;
  photo: string;
  /** Not shown on counsellor cards */
  rating?: number;
  tags: StudentStoryTag[];
  quote: string;
  videoSrc: string;
  /** CSS object-position that keeps the speaker in frame when the video is cropped to portrait */
  videoPosition?: string;
  /** Still from the video, shown before it plays */
  videoPoster?: string;
  /** Pre-blurred copy of the still that fills the sides behind a portrait video (a file, not a CSS blur,
      so nothing has to be re-blurred while the video plays) */
  videoBackdrop?: string;
  /** Counsellor cards get a counsellor seal and label instead of the student ones */
  kind?: "student" | "counsellor";
  /** Shown on counsellor cards in place of the programme, rating and tags */
  experience?: string;
};

// Bunny CDN folder that holds every photo and video of this section. To move them, change this one line
// and keep the file names the same.
const MEDIA_BASE = "https://ecampus-admin-ui.b-cdn.net/homepage";
const media = (file: string) => `${MEDIA_BASE}/${file}`;

// TODO: the quotes on the five counsellor cards are placeholders — replace them with lines from their videos.
export const STUDENT_STORIES: StudentStoryT[] = [
  {
    id: "swati-pal",
    name: "Swati Pal",
    kind: "counsellor",
    program: "Admission Counsellor",
    experience: "2 years experience",
    photo: media("swati-card.webp"),
    tags: [],
    quote:
      "My job is to make the choice simple: which universities are UGC-entitled, what fits your budget, and how to apply without any stress.",
    videoSrc: media("swati-video.mp4"),
    videoPoster: media("swati-poster.jpg"),
    videoBackdrop: media("swati-backdrop.jpg"),
  },
  {
    id: "abdul-umair-khan",
    name: "Abdul Umair Khan",
    kind: "counsellor",
    program: "Admission Counsellor",
    experience: "1 year experience",
    photo: media("umair-card.webp"),
    tags: [],
    quote:
      "I stay with you from the first call to admission, answering every question about documents, exams and fees along the way.",
    videoSrc: media("umair-video.mp4"),
    videoPoster: media("umair-poster.jpg"),
    videoBackdrop: media("umair-backdrop.jpg"),
  },
  {
    id: "anita",
    name: "Anita Rawat",
    kind: "counsellor",
    program: "Admission Counsellor",
    experience: "5+ years experience",
    photo: media("anita-card.webp"),
    tags: [],
    quote:
      "From comparing universities to finishing your application, I walk you through each step so you always know what comes next.",
    videoSrc: media("anita-video.mp4"),
    videoPoster: media("anita-poster.jpg"),
    videoBackdrop: media("anita-backdrop.jpg"),
  },
  {
    id: "abhishek",
    name: "Abhishek Raj",
    kind: "counsellor",
    program: "Admission Counsellor",
    experience: "6+ years experience",
    photo: media("abhishek-card.webp"),
    tags: [],
    quote:
      "I look at your background, budget and goals first, then shortlist the online programmes that genuinely fit, with no pressure to decide.",
    videoSrc: media("abhishek-video.mp4"),
    videoPoster: media("abhishek-poster.jpg"),
    videoBackdrop: media("abhishek-backdrop.jpg"),
  },
  {
    id: "rohini-tripathi",
    name: "Rohini Tripathi",
    kind: "counsellor",
    program: "Admission Counsellor",
    experience: "2.5 years experience",
    photo: media("rohini-card.webp"),
    tags: [],
    quote:
      "Tell me what you want from your career and I'll help you compare approvals, fees and support across universities before you decide.",
    videoSrc: media("rohini-video.mp4"),
    videoPoster: media("rohini-poster.jpg"),
    videoBackdrop: media("rohini-backdrop.jpg"),
  },
];
