import { motion } from "framer-motion";

const projectsData = [
  {
    title: "Plantify ",
    description: "An app to manage plants...",
    imageUrl: require("../assets/projectsImages/plantify.jpg"),
    githubUrl: "https://github.com/Asmaa63/plantify",
    liveUrl: "https://plantify-7d1k.vercel.app/",
  },
  {
    title: "Mopile App",
    description: "Mobile app for business...",
    imageUrl: require("../assets/projectsImages/Mobile.jpg"),
    githubUrl: "https://github.com/Asmaa63/Mobile",
    liveUrl: "https://mobile-teal.vercel.app/#",
  },
  {
    title: "Weather & Outfits",
    description: "determined Weather by the location",
    imageUrl: require("../assets/projectsImages/Weather.png"),
    githubUrl: "https://github.com/Asmaa63/weather-outfits",
    liveUrl: "https://weather-outfits-ux3q.vercel.app/",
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
