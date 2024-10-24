import { motion } from "framer-motion";

const skillsData = [
  "HTML",
  "CSS",
  "Bootstrap",
  "JavaScript",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "React Hooks",
  "REST API",
  "Context API",
  "Redux",
  "Redux Toolkit",
  "React Native",
  "JSON",
];

const Skills = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-indigo-600 to-purple-600">
      <h2 className="text-4xl font-bold text-center text-white mb-12">Skills</h2>
      <div className="container mx-auto flex justify-center text-center">
        <motion.ul
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
        >
          {skillsData.map((skill, index) => (
            <motion.li
              key={index}
              className="text-xl font-semibold text-white bg-indigo-800 py-4 px-6 rounded-lg shadow-lg hover:bg-purple-500 hover:shadow-xl transition-all duration-300 ease-in-out"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {skill}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Skills;
