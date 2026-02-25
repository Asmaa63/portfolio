import { motion } from "framer-motion";
import * as IconsFa from "react-icons/fa";

const FaGithub = IconsFa.FaGithub as any;
const FaExternalLinkAlt = IconsFa.FaExternalLinkAlt as any;

const projectsData = [
//   {
//   title: "EduNext LMS Platform",
//   description: "A comprehensive Full-Stack Learning Management System (LMS) featuring a dynamic course catalog, integrated Stripe payments, and a secure student dashboard. Supports complete multilingual localization (i18n) for global reach.",
//   imageUrl: require("../assets/projectsImages/CoursePlatform.png"), 
//   githubUrl: "https://github.com/Asmaa63/Courses-platform.git",
//   liveUrl: "PUT_YOUR_LIVE_LINK",
//   tags: [
//     "Next.js 15",
//     "Prisma ORM",
//     "PostgreSQL",
//     "Stripe Payments",
//     "TanStack Query",
//     "Redux Toolkit",
//     "Next-Auth",
//     "Tailwind CSS",
//     "i18n (next-intl)"
//   ],
// },
  {
  title: "Dar Al-Akeeli Crew Website",
  description: "A fully responsive multilingual corporate website for an event management company, built with Next.js 16, Tailwind CSS, and custom Language Context for RTL/LTR dynamic switching with persistent localization.",
  imageUrl: require("../assets/projectsImages/Crew.png"), 
  githubUrl: "https://github.com/Asmaa63/Dar-Al-Aqeeli.git",
  liveUrl: "https://dar-al-akeeli.vercel.app/",
  tags: ["Next.js 16", "TypeScript", "Tailwind CSS", "Context API", "i18n", "RTL/LTR", "Framer Motion"],
 },
  {
    title: "Shop Website",
    description: "Designed Full E-commerce site with Next.js and Tailwind CSS",
    imageUrl: require("../assets/projectsImages/ShopEc.png"),
    githubUrl: "https://github.com/Asmaa63/Shop-Website",
    liveUrl: "https://shop-website-ylh8-asjpj5745-asmaa-sharafs-projects.vercel.app/site",
    tags: ["Next.js 15", "Full-Stack", "TypeScript", "MongoDB", "Mongoose", "NextAuth", "Stripe", "React Query", "Zustand", "Tailwind CSS"]
  },
  {
    title: "Dashboard",
    description: "E-commerce Admin Dashboard built with Next.js, offering full management of products, orders, customers, and analytics.",
    imageUrl: require("../assets/projectsImages/dashbord.png"),
    githubUrl: "https://github.com/Asmaa63/ecommerce-dashboard",
    liveUrl: "https://ecommerce-dashboard-cw0d029pb-asmaa-sharafs-projects.vercel.app/register",
    tags: ["Next.js 15", "TypeScript", "Admin Dashboard", "SWR", "Axios", "React Hook Form", "Zod", "Recharts", "Tailwind CSS", "Radix UI"]
  },
  {
    title: "Travel Website",
    description: "A multilingual travel website built with Next.js, offering seamless browsing of destinations.",
    imageUrl: require("../assets/projectsImages/Travel.png"),
    githubUrl: "https://github.com/Asmaa63/Travel-Nextjs",
    liveUrl: "https://travel-nextjs-eight.vercel.app/",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS 4", "Responsive Design", "App Router", "Lucide Icons"]
  },
  {
    title: "Carebridge Therapeutics",
    description: "Serving home health agencies across the greater Chicago area.",
    imageUrl: require("../assets/projectsImages/carbridge.jpg"),
    githubUrl: "https://github.com/Asmaa63/CareBridge.git",
    liveUrl: "https://carebridge-rosy.vercel.app/",
    tags: ["React", "TypeScript", "Vite", "React Router", "Tailwind CSS", "Framer Motion", "EmailJS", "Responsive Design"]
  },
  {
    title: "Plantify",
    description: "An app to manage plants using ReactJs",
    imageUrl: require("../assets/projectsImages/plantify.jpg"),
    githubUrl: "https://github.com/Asmaa63/plantify",
    liveUrl: "https://plantify-7d1k.vercel.app/",
    tags: ["React", "JavaScript", "Bootstrap 5", "React Router", "Axios", "REST API", "Carousel UI", "Responsive Design"]
  },
  {
    title: "Mobile App Design",
    description: "Simple Design Mobile app using HTML, CSS, JS",
    imageUrl: require("../assets/projectsImages/Mobile.jpg"),
    githubUrl: "https://github.com/Asmaa63/Mobile",
    liveUrl: "https://mobile-teal.vercel.app/#",
    tags: ["React", "JavaScript", "Create React App", "Bootstrap 5", "React Router v6", "Axios", "REST API", "Slick Carousel", "Responsive Design"]
  },
  {
    title: "Weather & Outfits",
    description: "Determined Weather by the location using Redux",
    imageUrl: require("../assets/projectsImages/Weather.png"),
    githubUrl: "https://github.com/Asmaa63/weather-outfits",
    liveUrl: "https://weather-outfits-ux3q.vercel.app/",
    tags: ["React", "TypeScript", "Vite", "Redux Toolkit", "React Redux", "Axios", "REST API", "React Router v6", "Framer Motion", "Tailwind CSS"]
  },
  {
    title: "Landing Page",
    description: "Simple Landing Page built using HTML and CSS.",
    imageUrl: require("../assets/projectsImages/LandinPage.jpeg"),
    githubUrl: "https://github.com/Asmaa63/Landing-Page.git",
    liveUrl: "https://landing-page-q.vercel.app/",
    tags: ["HTML", "CSS"],
  },
  {
    title: "Interior Design",
    description: "Project built with HTML, CSS (Tailwind CSS)",
    imageUrl: require("../assets/projectsImages/InteriorDesign.jpeg"),
    githubUrl: "https://github.com/Asmaa63/interior-design-landing-page.git",
    liveUrl: "https://interior-design-landing-page-peach.vercel.app/",
    tags: ["Tailwind CSS"],
  },
  {
    title: "CODING",
    description: "Design Project Using HTML, CSS animation",
    imageUrl: require("../assets/projectsImages/CODING.jpeg"),
    githubUrl: "https://github.com/Asmaa63/CODING.git",
    liveUrl: "https://coding-sljc.vercel.app/",
    tags: ["HTML", "CSS"],
  },
  {
    title: "ToDo List",
    description: "Design ToDo List using JavaScript",
    imageUrl: require("../assets/projectsImages/ToDo.jpeg"),
    githubUrl: "https://github.com/Asmaa63/ToDo-List.git",
    liveUrl: "https://to-do-list-gamma-lovat.vercel.app/",
    tags: ["JavaScript"],
  },
  {
    title: "Clock",
    description: "Design Clock using JavaScript",
    imageUrl: require("../assets/projectsImages/clock.jpeg"),
    githubUrl: "https://github.com/Asmaa63/Clock.git",
    liveUrl: "https://asmaa63.github.io/Clock/",
    tags: ["JavaScript"],
  },
  {
    title: "Calculator",
    description: "Design Calculator using JavaScript",
    imageUrl: require("../assets/projectsImages/Calculate.jpeg"),
    githubUrl: "https://github.com/Asmaa63/cal.git",
    liveUrl: "https://asmaa63.github.io/cal/",
    tags: ["JavaScript"],
  },
];

const Projects = () => {
  return (
    <section className="relative py-28 bg-[#0a0a0f] overflow-hidden">
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-indigo-400 text-sm font-bold tracking-[0.35em] uppercase mb-3">
            My Work
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white">
            Featured{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #a855f7)" }}
            >
              Projects
            </span>
          </h2>
          <div className="mt-5 w-20 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-indigo-500/40 transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="relative overflow-hidden h-52 bg-[#0d0d15]">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-5 gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-white/15 backdrop-blur-md border border-white/25 rounded-full text-white text-sm font-semibold hover:bg-indigo-500/40 transition-colors duration-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaGithub /> GitHub
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-indigo-500/90 backdrop-blur-md border border-indigo-400/40 rounded-full text-white text-sm font-semibold hover:bg-indigo-600 transition-colors duration-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaExternalLinkAlt className="text-xs" /> Live Demo
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-indigo-300 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-base leading-relaxed mb-5">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-sm text-indigo-300 bg-indigo-500/10 border border-indigo-500/25 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;