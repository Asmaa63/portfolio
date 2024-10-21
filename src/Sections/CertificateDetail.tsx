import { useParams } from "react-router-dom";
import { certificatesData } from "./Certificates";

const CertificateDetail = () => {
  const { id } = useParams<{ id: string }>();
  const certificateId = Number(id);
  const certificate = certificatesData[certificateId];

  if (isNaN(certificateId) || certificateId < 0 || certificateId >= certificatesData.length) {
    return <div>Certificate not found!</div>;
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg">
        <img
          src={certificate.imageUrl}
          alt={certificate.title}
          className="w-full h-auto rounded-t-lg"
        />
        <h2 className="text-center text-xl font-bold p-4">{certificate.title}</h2>
      </div>
    </div>
  );
};

export default CertificateDetail;
