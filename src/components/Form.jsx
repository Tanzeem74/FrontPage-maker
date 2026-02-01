import React from 'react';

function Form({ data, setData }) {
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const inputStyle = "w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm";

  return (
    <div className="bg-white p-5 shadow-lg rounded-xl space-y-4 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Fill Details</h2>

      <div className="space-y-3">
        <p className="text-xs font-bold text-blue-600 uppercase">Course Information</p>
        <input name="courseTitle" placeholder="Course Title" onChange={handleChange} className={inputStyle} />
        <input name="courseCode" placeholder="Course Code" onChange={handleChange} className={inputStyle} />
        <input name="assignmentTitle" placeholder="Assignment / Report Title" onChange={handleChange} className={inputStyle} />
      </div>

      <div className="h-px bg-gray-100 my-2"></div>

      <div className="space-y-3">
        <p className="text-xs font-bold text-blue-600 uppercase">Submitted To (Teacher)</p>
        <input name="teacherName" placeholder="Teacher Name" onChange={handleChange} className={inputStyle} />
        <input name="designation" placeholder="Designation" onChange={handleChange} className={inputStyle} />
        <input name="faculty" placeholder="Faculty/Department" onChange={handleChange} className={inputStyle} />
      </div>

      <div className="h-px bg-gray-100 my-2"></div>

      <div className="space-y-3">
        <p className="text-xs font-bold text-blue-600 uppercase">Submitted By (Student)</p>
        <input name="studentName" placeholder="Your Name" onChange={handleChange} className={inputStyle} />
        <input name="studentId" placeholder="Your ID" onChange={handleChange} className={inputStyle} />
        
        <div className="grid grid-cols-2 gap-3">
          <input name="batch" placeholder="Batch" onChange={handleChange} className={inputStyle} />
          <input name="section" placeholder="Section" onChange={handleChange} className={inputStyle} />
        </div>
        
        <div className="mt-2">
          <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Submission Date</label>
          <input type="date" name="date" value={data.date} onChange={handleChange} className={inputStyle} />
        </div>
      </div>
    </div>
  );
}

export default Form;