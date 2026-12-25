import type { Service, Photo, Story, Step } from "../types";
/** HOME CONTENT: edit cards, photos and reviews here. */

export const services = [
  {
    "title": "Full Event Planning",
    "description": "From venue scouting and vendor curation to day-of execution, we manage every element of your event so you don't have to think about a single detail.",
    "features": [
      "Venue selection & negotiation",
      "Full vendor team management",
      "Budget tracking & reporting",
      "Design concept & styling"
    ]
  },
  {
    "title": "Day-of Coordination",
    "description": "You've planned everything — now let us make sure it runs perfectly. Our team steps in on your big day to manage every detail, keeping your timeline on track and vendors in line.",
    "features": [
      "Vendor arrival & coordination",
      "Timeline management",
      "On-site troubleshooting",
      "Ceremony & reception flow"
    ]
  },
  {
    "title": "Partial Planning & Styling",
    "description": "Already have some pieces in place? We step in at any stage to fill the gaps — from vendor recommendations and design direction to final logistics support.",
    "features": [
      "Vendor selection & booking",
      "Design mood & aesthetic direction",
      "Budget review & guidance",
      "Month-of coordination"
    ]
  }
] satisfies Service[];

export const gallery = [
  {
    "title": "The Ashwood Wedding",
    "location": "Wedding • Santa Rosa, Laguna PH",
    "image": "/assets/medias/images/JIT-Gallery-01.jpg", "width": 1920, "height": 1080,
    "alt": "The Ashwood Wedding reception table",
    "classes": "gallery__item gallery__item--wide reveal-card relative cursor-pointer overflow-hidden [will-change:transform] [grid-column:span_2] max-[769px]:[grid-column:span_1] max-[769px]:[height:420px] max-[769px]:[max-width:100%]"
  },
  {
    "title": "The Reyes Debut",
    "location": "Debut • Nuvali, Laguna PH",
    "image": "/assets/medias/images/JIT-Gallery-02.jpg", "width": 1920, "height": 1080,
    "alt": "The Reyes Debut celebration",
    "classes": "gallery__item reveal-card reveal-delay-1 relative cursor-pointer overflow-hidden [will-change:transform] [grid-column:span_1] max-[769px]:[grid-column:span_1] max-[769px]:[height:420px] max-[769px]:[max-width:100%]"
  },
  {
    "title": "Garden Terrace Bridal Shower",
    "location": "Bridal Shower • Tagaytay PH",
    "image": "/assets/medias/images/JIT-Gallery-03.jpg", "width": 1920, "height": 1080,
    "alt": "Garden Terrace Bridal Shower",
    "classes": "gallery__item reveal-card reveal-delay-2 relative cursor-pointer overflow-hidden [will-change:transform] [grid-column:span_1] max-[769px]:[grid-column:span_1] max-[769px]:[height:420px] max-[769px]:[max-width:100%]"
  },
  {
    "title": "La Belle Fête",
    "location": "Birthday Celebration • Makati, Metro Manila",
    "image": "/assets/medias/images/JIT-Gallery-04.jpg", "width": 1920, "height": 1080,
    "alt": "La Belle Fête birthday celebration",
    "classes": "gallery__item reveal-card reveal-delay-1 relative cursor-pointer overflow-hidden [will-change:transform] [grid-column:span_1] max-[769px]:[grid-column:span_1] max-[769px]:[height:420px] max-[769px]:[max-width:100%]"
  },
  {
    "title": "The Dela Cruz Anniversary",
    "location": "Anniversary • Batangas City PH",
    "image": "/assets/medias/images/JIT-Gallery-05.jpg", "width": 1920, "height": 1080,
    "alt": "The Dela Cruz Anniversary dinner",
    "classes": "gallery__item reveal-card reveal-delay-2 relative cursor-pointer overflow-hidden [will-change:transform] [grid-column:span_1] max-[769px]:[grid-column:span_1] max-[769px]:[height:420px] max-[769px]:[max-width:100%]"
  },
  {
    "title": "Twilight Garden Reception",
    "location": "Wedding • Santa Rosa, Laguna PH",
    "image": "/assets/medias/images/JIT-Gallery-06.jpg", "width": 1920, "height": 1080,
    "alt": "Twilight Garden Wedding Reception",
    "classes": "gallery__item gallery__item--wide reveal-card relative cursor-pointer overflow-hidden [will-change:transform] [grid-column:span_2] max-[769px]:[grid-column:span_1] max-[769px]:[height:420px] max-[769px]:[max-width:100%]"
  },
  {
    "title": "Pastel Blooms Debut",
    "location": "Debut • Calamba, Laguna PH",
    "image": "/assets/medias/images/JIT-Gallery-07.jpg", "width": 1920, "height": 1080,
    "alt": "Pastel Blooms Debut",
    "classes": "gallery__item reveal-card reveal-delay-1 relative cursor-pointer overflow-hidden [will-change:transform] [grid-column:span_1] max-[769px]:[grid-column:span_1] max-[769px]:[height:420px] max-[769px]:[max-width:100%]"
  }
] satisfies Photo[];

export const stories = [
  {
    "message": "\"We can't thank Just In Time Events enough for making our wedding so spectacular. si ano was able to relax and truly enjoy the moment knowing every detail was in such capable hands. It was everything we ever dreamed of and more!\"",
    "name": "Dannielle & Si Ano",
    "event": [
      "Full Wedding Planning",
      "Santa Rosa, Laguna"
    ],
    "avatar": "/assets/medias/images/BANABAN, DANNIELLE MARVIC H. (4TH).jpg", "width": 1302, "height": 1326,
    "alt": "Dannielle"
  },
  {
    "message": "\"Just in time is true to its words: Just in time, from the planning phase, to the preparation phase, and to the actual event phase, and up until the post event phase, it will make sure it does have your back and the event will go smooth and hassle-free for its clients/celebrants, just in time. In short, it is hands-on at all times and making sure that your special events won't be just special but will be a memorable one, each time.\"",
    "name": "Zymie Pingal",
    "event": [
      "Church Event",
      "Santa Rosa, Laguna"
    ],
    "avatar": "/assets/medias/images/PINGAL, ZYMIE.jpg", "width": 720, "height": 1280,
    "alt": "Zymie Pingal"
  },
  {
    "message": "A year ago we got married and it was one of the beautiful milestones that we had. Would like to give credits to our astounding overall coordinator/planner/organizer. Thank you for accepting our challenge Justine! We have no doubt that our wedding would be one of a kind, because of you. @ from Day 1 to our Amazing wedding Day, Justine was very hands on! Thank you Just in Time, you are really a big help to us! A must and non nego supplier! Definitely worth the penny!",
    "name": "Mr. & Mrs. Mamaed",
    "event": [
      "Wedding",
      "Affinitress, Tagaytay"
    ],
    "avatar": "/assets/medias/images/Mamaed.jpg", "width": 2048, "height": 1365,
    "alt": "Mr and Mrs Mamaed Wedding photo"
  }
] satisfies Story[];

export const steps = [
  {
    "title": "Discovery Consultation",
    "body": "We begin with an in-depth conversation — in person or virtually — to understand your vision, values, and the feeling you want to create. No two events are the same, and this conversation is where yours begins to take shape."
  },
  {
    "title": "Design & Strategy",
    "body": "We build a bespoke event concept — from venue and aesthetic direction to a curated vendor team and detailed budget framework. Every recommendation is tailored, never templated."
  },
  {
    "title": "Coordination & Refinement",
    "body": "We manage all logistics, vendor communications, and timeline details as your event takes shape. Regular check-ins keep you informed without overwhelming you — and our team handles every pivot gracefully."
  },
  {
    "title": "Flawless Execution",
    "body": "On the day itself, our team arrives early and stays until the last guest departs. You simply arrive, celebrate, and live fully in the moment. We'll handle everything else — just in time."
  }
] satisfies Step[];
