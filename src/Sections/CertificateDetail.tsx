import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { certificatesData } from "./Certificates";

const CertificateDetail = () => {
  const { id } = useParams<{ id: string }>();
  const certificateId = Number(id);

  if (
    isNaN(certificateId) ||
    certificateId < 0 ||
    certificateId >= certificatesData.length
  ) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0f] text-white gap-5">
        <p className="text-3xl font-bold">Certificate not found!</p>
        <Link
          to="/certificates"
          className="text-indigo-400 hover:text-indigo-300 text-base font-medium underline"
        >
          ← Back to Certificates
        </Link>
      </div>
    );
  }

  const certificate = certificatesData[certificateId];
  const prevId = certificateId > 0 ? certificateId - 1 : null;
  const nextId = certificateId < certificatesData.length - 1 ? certificateId + 1 : null;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#0a0a0f] px-8 py-20 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(99,102,241,0.13) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to="/certificates"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-indigo-400 text-base font-medium mb-10 transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Certificates
          </Link>
        </motion.div>

        <motion.div
          className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Top accent bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

          <div className="p-9 pb-5">
            <motion.img
              src={certificate.imageUrl}
              alt={certificate.title}
              className="w-full h-auto rounded-2xl shadow-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            />
          </div>

          <div className="px-9 pb-9 pt-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-indigo-400 text-xs font-bold tracking-[0.3em] uppercase mb-2">
                  Certificate of Completion
                </p>
                <h2 className="text-white text-2xl font-bold">{certificate.title}</h2>
              </div>
              <div className="shrink-0 w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 text-base font-bold font-mono">
                {String(certificateId + 1).padStart(2, "0")}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Prev / Next */}
        <motion.div
          className="flex justify-between mt-7 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {prevId !== null ? (
            <Link
              to={`/certificates/${prevId}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-base text-gray-400 bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:text-indigo-400 font-medium transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </Link>
          ) : <div />}
          {nextId !== null ? (
            <Link
              to={`/certificates/${nextId}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-base text-gray-400 bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:text-indigo-400 font-medium transition-all duration-200"
            >
              Next
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : <div />}
        </motion.div>
      </div>
    </div>
  );
};

export default CertificateDetail;