import type { FaqItem, TestimonyPermissionOption } from "@/types";

export const TESTIMONY_PERMISSION_OPTIONS: TestimonyPermissionOption[] = [
  {
    value: "public",
    title: "Option 1 (Public Publication):",
    description:
      "I am happy for Jemicare Foundation to publish my testimony, pictures or videos on its website and social media platforms.",
  },
  {
    value: "private",
    title: "Option 2 (Private Internal Review):",
    description:
      "I would like my testimony to be reviewed and kept private. I do not give permission for public publication.",
  },
];

export const TESTIMONY_MAX_UPLOAD_MB = 30;
export const TESTIMONY_MAX_UPLOAD_BYTES = TESTIMONY_MAX_UPLOAD_MB * 1024 * 1024;
export const TESTIMONY_ACCEPTED_UPLOAD_TYPES = ".jpg,.jpeg,.png,.mp4";

export const TESTIMONY_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who can submit a testimony?",
    answer:
      "Anyone who has received grants, training, business support, or emergency assistance from JemiCare Foundation, or family members whose lives were directly touched by our work.",
  },
  {
    question: "Will my testimony be shared publicly without my permission?",
    answer:
      "No. We strictly honour the choice you make in Part D. If you choose private review, your submission will only be read internally by our leadership team and will never be published online. We only publish stories where clear permission is granted.",
  },
  {
    question: "What kinds of photos or videos should I upload?",
    answer:
      "Photos or short video clips showing you, your family, or the trade/business you run with the support received are welcome. Accepted formats are JPG, PNG, and MP4 up to 30MB.",
  },
  {
    question: "Will my testimony be edited before publication?",
    answer:
      "We may lightly clean up spelling, punctuation, or grammar for readability, but we will never alter your words, story, or message.",
  },
  {
    question: "Can I remain anonymous if I want my story published?",
    answer:
      "Yes. If you wish to inspire others through your story but prefer to keep your real name confidential, indicate this in your submission or email us at help@jemicarefoundation.org and we will use an alias.",
  },
];
