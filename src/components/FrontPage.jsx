import { forwardRef } from "react";

const logo = "https://images.seeklogo.com/logo-png/44/1/leading-university-logo-png_seeklogo-445048.png";

const FrontPage = forwardRef(({ data }, ref) => {
  return (
    <div
      ref={ref}
      className="w-[210mm] h-[297mm] bg-white px-16 py-14 text-black border shadow-lg mx-auto"
    >
      {/* Logo */}
      <div className="flex justify-center mb-4">
        <img src={logo} alt="Leading University Logo" className="h-24" />
      </div>

      {/* University Name */}
      <h1 className="text-center text-2xl font-bold">
        Leading University
      </h1>
      <h2 className="text-center text-lg mt-1 mb-10 font-medium">
        Computer Science & Engineering
      </h2>

      {/* Course Info (CENTER + ALIGNED) */}
      <div className="flex justify-center mb-8">
        <div className="text-sm space-y-2 w-112.5"> {/* w-112.5 er bodole direct px use kora safe */}
          <div className="flex">
            <span className="w-32 font-semibold text-left">Course Title:</span>
            <span className="flex-1 text-left">{data.courseTitle}</span>
          </div>
          <div className="flex">
            <span className="w-32 font-semibold text-left">Course Code:</span>
            <span className="flex-1 text-left">{data.courseCode}</span>
          </div>
          <div className="flex">
            <span className="w-32 font-semibold text-left">Title:</span>
            <span className="flex-1 text-left">{data.assignmentTitle}</span>
          </div>
        </div>
      </div>

      {/* Submitted To */}
      <div className="text-sm mb-10">
        <p className="font-bold underline text-center mb-2">
          Submitted To:
        </p>
        <div className="flex justify-center">
          <div className="w-112.5 space-y-1 text-left">
            <p><span className="font-semibold">Name:</span> {data.teacherName}</p>
            <p><span className="font-semibold">Designation:</span> {data.designation}</p>
            <p><span className="font-semibold">Faculty:</span> {data.faculty}</p>
          </div>
        </div>
      </div>

      {/* Submitted By Box */}
      <div className="flex justify-center mb-10">
        <div className="border border-black w-87.5 p-4 text-sm">
          <p className="font-bold underline text-center mb-3">
            Submitted By:
          </p>
          <div className="space-y-1">
            <p><span className="font-semibold">Name:</span> {data.studentName}</p>
            <p><span className="font-semibold">Department:</span> Computer Science & Engineering</p>
            <p><span className="font-semibold">Batch:</span> {data.batch || "61"}</p>
            <p><span className="font-semibold">Section:</span> {data.section || "A"}</p>
            <p><span className="font-semibold">ID:</span> {data.studentId}</p>
          </div>
        </div>
      </div>

      {/* Submission Date */}
      <p className="text-sm text-center mt-6">
        <b>Submission Date:</b> {data.date}
      </p>
    </div>
  );
});

export default FrontPage;