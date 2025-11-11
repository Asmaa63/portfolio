import { motion } from "framer-motion";

const skillsData = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Redux Toolkit",
  "Context API",
  "REST API",
  "Responsive Design",
  "Framer Motion",
  "Git & GitHub",
  "React Hooks",
  "JSON",
  "Scalability",
];

const Skills = () => {
  return (
    <motion.section
      id="skills"
      className="py-16 bg-gradient-to-r from-indigo-600 to-purple-700"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        Skills
      </h2>
      <div className="max-w-6xl mx-auto flex justify-center text-center">
        <motion.ul
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {skillsData.map((skill, index) => (
            <motion.li
              key={index}
              className="text-lg font-semibold text-white bg-indigo-800 py-4 px-6 rounded-xl shadow-lg hover:bg-purple-500 hover:shadow-2xl transition-all duration-300 ease-in-out"
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {skill}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.section>
  );
};

export default Skills;
