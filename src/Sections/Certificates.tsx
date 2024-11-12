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
    imageUrl: require( "../assets/certificateimages/sololearn-javascript.jpg"),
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

const Certificates = () => {
  return (
    <section className="py-10 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8">Certificates</h2>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificatesData.map((cert, index) => (
          <Link to={`/certificates/${index}`} key={index}>
            <motion.div
              className="text-center bg-white rounded-lg shadow-lg overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <motion.img
                src={cert.imageUrl}
                alt={cert.title}
                className="pt-5 w-full h-52 object-contain rounded-t-lg"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              />
              <motion.h3
                className="text-xl font-bold mt-4 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.1 }}
              >
                {cert.title}
              </motion.h3>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
