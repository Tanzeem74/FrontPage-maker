import { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import Form from "./components/Form";
import FrontPage from "./components/FrontPage";

export default function App() {
  const [data, setData] = useState({
    courseTitle: "", courseCode: "", assignmentTitle: "",
    teacherName: "", designation: "", faculty: "",
    studentName: "", studentId: "", batch: "", section: "", date: "2026-02-01"
  });

  const componentRef = useRef(null);

  // Eita shobcheye stable approach
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col lg:flex-row p-4 gap-6">
      <div className="w-full lg:w-1/3">
        <Form data={data} setData={setData} />
        <button 
          onClick={() => handlePrint()}
          className="w-full mt-4 bg-blue-600 text-white p-3 rounded font-bold shadow-md hover:bg-blue-700 active:scale-95 transition-all"
        >
          Print / Download A4
        </button>
      </div>

      <div className="w-full lg:w-2/3 bg-white p-2 border overflow-x-auto rounded shadow-inner">
        {/* Container for Preview */}
        <div className="scale-[0.4] sm:scale-[0.6] md:scale-[0.8] lg:scale-[0.9] origin-top mx-auto">
          <FrontPage ref={componentRef} data={data} />
        </div>
      </div>
    </div>
  );
}