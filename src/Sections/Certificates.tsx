import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const certificatesData = [
  {
    title: "ITI Html-Css",
    imageUrl: require("../assets/certificateimages/ITI-HTML-CSS.jpg"),
  },
  {
    title: "ITI React Development",
    imageUrl: require("../assets/certificateimages/ITI-REACT.jpg"),
  },
  {
    title: "Sololearn Javascript",
    imageUrl: require("../assets/certificateimages/sololearn-javascript.jpg"),
  },
  {
    title: "Modern JavaScript ES6",
    imageUrl: require("../assets/certificateimages/mahara-tech-modernjavascript.jpg"),
  },
  {
    title: "GDSC Front-End Development",
    imageUrl: require("../assets/certificateimages/GDSC-FRONT-END.jpg"),
  },
  {
    title: "Proxym-Group Internship",
    imageUrl: require("../assets/certificateimages/Proxym.jpg"),
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Certificates = () => {
  return (
    <section className="relative py-28 bg-[#0a0a0f] overflow-hidden">
      <div
        className="absolute bottom-0 left-0 w-[550px] h-[550px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,1) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-indigo-400 text-sm font-bold tracking-[0.35em] uppercase mb-3">
            Achievements
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white">
            My{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #a855f7)" }}
            >
              Certificates
            </span>
          </h2>
          <div className="mt-5 w-20 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {certificatesData.map((cert, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Link to={`/certificates/${index}`}>
                <motion.div
                  className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden cursor-pointer"
                  whileHover={{ y: -8, borderColor: "rgba(99,102,241,0.45)" }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                  {/* Number badge */}
                  <div className="absolute top-4 left-4 z-20 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-indigo-500/30">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* View button on hover */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="px-5 py-2.5 bg-white/15 backdrop-blur-md border border-white/25 rounded-full text-white text-sm font-semibold shadow-xl">
                      View Certificate
                    </span>
                  </div>

                  <div className="p-6 pb-0">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="w-full h-48 object-contain rounded-xl"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-white font-bold text-base group-hover:text-indigo-300 transition-colors duration-300">
                      {cert.title}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1.5 font-medium">Certificate of Completion</p>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;