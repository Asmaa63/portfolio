import { motion } from "framer-motion";

const projectsData = [
  {
    title: "Shop Website",
    description: "Designed Full E-commerce site with Next.js and Tailwind CSS",
    imageUrl: require("../assets/projectsImages/ShopEc.png"), 
    githubUrl: "https://github.com/Asmaa63/Shop-Website",
    liveUrl: "https://shop-website-ylh8-asjpj5745-asmaa-sharafs-projects.vercel.app/site",
  },
  {
    title: "Dashbord",
    description: "E-commerce Admin Dashboard built with Next.js, offering full management of products, orders, customers, and analytics.",
    imageUrl: require("../assets/projectsImages/dashbord.png"), 
    githubUrl: "https://github.com/Asmaa63/ecommerce-dashboard",
    liveUrl: "https://ecommerce-dashboard-cw0d029pb-asmaa-sharafs-projects.vercel.app/register",
  },
  {
    title: "Travel Website",
    description: "A multilingual travel website built with Next.js, offering seamless browsing of destinations.",
    imageUrl: require("../assets/projectsImages/Travel.png"),
    githubUrl: "https://github.com/Asmaa63/Travel-Nextjs",
    liveUrl: "https://travel-nextjs-eight.vercel.app/",
  },
  {
    title: "Carebridge Therapeutics",
    description: "Serving home health agencies across the greater Chicago area.",
    imageUrl: require("../assets/projectsImages/carbridge.jpg"),
    githubUrl: "https://github.com/Asmaa63/CareBridge.git",
    liveUrl: "https://carebridge-rosy.vercel.app/",
  },
  {
    title: "Plantify ",
    description: "An app to manage plants using ReactJs",
    imageUrl: require("../assets/projectsImages/plantify.jpg"),
    githubUrl: "https://github.com/Asmaa63/plantify",
    liveUrl: "https://plantify-7d1k.vercel.app/",
  },
  {
    title: "Mopile App",
    description: "Simple Design Mobile app using html, css, js",
    imageUrl: require("../assets/projectsImages/Mobile.jpg"),
    githubUrl: "https://github.com/Asmaa63/Mobile",
    liveUrl: "https://mobile-teal.vercel.app/#",
  },
  {
    title: "Weather & Outfits",
    description: "determined Weather by the location using Redux",
    imageUrl: require("../assets/projectsImages/Weather.png"),
    githubUrl: "https://github.com/Asmaa63/weather-outfits",
    liveUrl: "https://weather-outfits-ux3q.vercel.app/",
  },
  {
    title: "Landing Page",
    description: "Simple Landing Page built using HTML and CSS.",
    imageUrl: require("../assets/projectsImages/LandinPage.jpeg"),
    githubUrl: "https://github.com/Asmaa63/Landing-Page.git",
    liveUrl: "https://landing-page-q.vercel.app/",
  },
  {
    title: "Interior Design",
    description: "Project built with HTML, CSS (Tailwind CSS)",
    imageUrl: require("../assets/projectsImages/InteriorDesign.jpeg"),
    githubUrl: "https://github.com/Asmaa63/interior-design-landing-page.git",
    liveUrl: "https://interior-design-landing-page-peach.vercel.app/",
  },
  {
    title: "CODING",
    description: "Design Project Using Html, Css animation",
    imageUrl: require("../assets/projectsImages/CODING.jpeg"),
    githubUrl: "https://github.com/Asmaa63/CODING.git",
    liveUrl: "https://coding-sljc.vercel.app/",
  },
  {
    title: "ToDo List",
    description: "Design ToDo List using JavaScript",
    imageUrl: require("../assets/projectsImages/ToDo.jpeg"),
    githubUrl: "https://github.com/Asmaa63/ToDo-List.git",
    liveUrl: "https://to-do-list-gamma-lovat.vercel.app/",
  },
  {
    title: "CLock",
    description: "Design Clock using JavaScript",
    imageUrl: require("../assets/projectsImages/clock.jpeg"),
    githubUrl: "https://github.com/Asmaa63/Clock.git",
    liveUrl: "https://asmaa63.github.io/Clock/",
  },
  {
    title: "Calculate",
    description: "Design Calculate using JavaScript",
    imageUrl: require("../assets/projectsImages/Calculate.jpeg"),
    githubUrl: "https://github.com/Asmaa63/cal.git",
    liveUrl: "https://asmaa63.github.io/cal/",
  },
];

const Projects = () => {
  return (
    <section className="py-10 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8">My Projects</h2>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project, index) => (
          <motion.div
            key={index}
            className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.03 }}
          >
            <motion.img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-64 object-contain" 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            />
            <div className="p-5">
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex justify-between items-center">
                <a
                  href={project.githubUrl}
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub
                </a>
                <a
                  href={project.liveUrl}
                  className="text-green-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
