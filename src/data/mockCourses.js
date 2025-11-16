export const courses = [
  {
    id: "1",
    title: "آموزش کامل React از صفر تا حرفه‌ای",
    slug: "react-complete",
    description: "یادگیری عمیق React با پروژه‌های واقعی و مدرن. از JSX تا Redux و Next.js",
    price: 890000,
    image: "https://placehold.co/600x400/orange/white",
    instructor: "علی رضایی",
    rating: 4.8,
    students: 3420,
    duration: "32 ساعت",
    level: "متوسط",
    certificate: true,
    isPublished: true,
    chapters: [
      {
        id: "c1",
        title: "مقدمه و مفاهیم پایه",
        lessons: [
          { id: "l1", title: "معرفی React و چرا؟", duration: 12, videoUrl: "https://www.youtube.com/embed/dGcsHMXbSOA", isFree: true, order: 1 },
          { id: "l2", title: "نصب و راه‌اندازی پروژه", duration: 8, videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0", isFree: false, order: 2 },
          { id: "l3", title: "JSX و کامپوننت‌ها", duration: 15, videoUrl: "https://www.youtube.com/embed/0ZJIktR3bRu", isFree: false, order: 3 },
        ]
      },
      {
        id: "c2",
        title: "کامپوننت‌ها و هوک‌ها",
        lessons: [
          { id: "l4", title: "useState و مدیریت حالت", duration: 18, videoUrl: "https://www.youtube.com/embed/O6P86uwfdR0", isFree: false, order: 4 },
          { id: "l5", title: "useEffect و Side Effects", duration: 22, videoUrl: "https://www.youtube.com/embed/0fYi8SGA20k", isFree: false, order: 5 },
        ]
      },
      {
        id: "c3",
        title: "روتینگ و فرم‌ها",
        lessons: [
          { id: "l6", title: "React Router DOM", duration: 20, videoUrl: "https://www.youtube.com/embed/Ul3y1LXxzdU", isFree: false, order: 6 },
        ]
      }
    ],
    learningPath: ["JSX", "State", "Routing", "API", "Deploy"]
  },
  {
    id: "2",
    title: "Next.js 14 – از صفر تا استقرار",
    slug: "nextjs-14",
    description: "یادگیری کامل Next.js با App Router، Server Components و SSR",
    price: 1250000,
    image: "https://placehold.co/600x400/blue/white",
    instructor: "سارا محمدی",
    rating: 4.9,
    students: 2890,
    duration: "28 ساعت",
    level: "پیشرفته",
    certificate: true,
    isPublished: true,
    chapters: [
      {
        id: "c4",
        title: "شروع با Next.js",
        lessons: [
          { id: "l7", title: "معرفی Next.js 14", duration: 10, videoUrl: "https://www.youtube.com/embed/1wZoGFFoKA0", isFree: true, order: 1 },
        ]
      }
    ],
    learningPath: ["App Router", "Server Components", "API Routes", "Deploy"]
  },
  {
    id: "3",
    title: "Tailwind CSS پروژه‌محور",
    slug: "tailwind-project",
    description: "طراحی رابط کاربری حرفه‌ای با Tailwind CSS و پروژه واقعی",
    price: 650000,
    image: "https://placehold.co/600x400/red/white",
    instructor: "محمد حسینی",
    rating: 4.7,
    students: 4120,
    duration: "18 ساعت",
    level: "مبتدی",
    certificate: true,
    isPublished: true,
    chapters: [
      {
        id: "c5",
        title: "مبانی Tailwind",
        lessons: [
          { id: "l8", title: "نصب و راه‌اندازی", duration: 8, videoUrl: "https://www.youtube.com/embed/6zIuA9iL0zI", isFree: true, order: 1 },
        ]
      }
    ],
    learningPath: ["Setup", "Responsive", "Dark Mode", "Project"]
  },
  {
    id: "4",
    title: "Node.js و Express – بک‌اند حرفه‌ای",
    slug: "nodejs-express",
    description: "ساخت API قدرتمند با Node.js، Express و MongoDB",
    price: 950000,
    image: "https://placehold.co/600x400/green/white",
    instructor: "رضا کریمی",
    rating: 4.6,
    students: 3100,
    duration: "30 ساعت",
    level: "متوسط",
    certificate: true,
    isPublished: false,
    chapters: [],
    learningPath: []
  },
  {
    id: "5",
    title: "TypeScript پیشرفته",
    slug: "typescript-advanced",
    description: "تسلط بر TypeScript با پروژه‌های واقعی",
    price: 1100000,
    image: "https://placehold.co/600x400/pink/white",
    instructor: "نازنین احمدی",
    rating: 4.9,
    students: 1980,
    duration: "25 ساعت",
    level: "پیشرفته",
    certificate: true,
    isPublished: true,
    chapters: [],
    learningPath: []
  }
];