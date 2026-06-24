import React, { useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const PrintLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reportData = location.state;
  const reportRef = useRef();

  const [isSaved, setIsSaved] = useState(reportData?.isSaved || false);
  const [searchTerm, setSearchTerm] = useState('');

  // If accessed directly from sidebar, show history
  if (!reportData) {
    const savedReports = JSON.parse(localStorage.getItem('reports_history') || '[]');
    
    const filteredReports = savedReports.filter(rep => 
      (rep.patientName || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="w-full max-w-6xl m-5 print:hidden">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-4">
          <p className="text-lg font-medium dark:text-gray-200">Exported Reports History</p>
          <div className="flex flex-wrap items-center gap-4">
            <input 
              type="text" 
              placeholder="Search by Patient Name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border dark:border-gray-600 rounded-full px-5 py-2 bg-white dark:bg-gray-800 text-sm dark:text-white outline-primary w-64 shadow-sm focus:ring-2 focus:ring-primary/20"
            />
            <button 
              onClick={() => navigate('/doctor-report')}
              className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:bg-blue-600 transition whitespace-nowrap shadow-sm"
            >
              + Create New Report
            </button>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded p-6 min-h-[50vh]">
          {savedReports.length === 0 ? (
             <div className="flex flex-col items-center justify-center p-12 text-center gap-4 h-full">
               <p className="text-gray-500 dark:text-gray-400 text-lg">No reports have been exported yet.</p>
             </div>
          ) : filteredReports.length === 0 ? (
             <div className="flex flex-col items-center justify-center p-12 text-center gap-4 h-full">
               <p className="text-gray-500 dark:text-gray-400 text-lg">No reports match your search query.</p>
             </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="border-b dark:border-gray-700">
                  <tr>
                    <th className="py-3 px-4 text-gray-600 dark:text-gray-300 font-semibold bg-gray-50 dark:bg-gray-700/50 rounded-tl">Export Date</th>
                    <th className="py-3 px-4 text-gray-600 dark:text-gray-300 font-semibold bg-gray-50 dark:bg-gray-700/50">Patient Name</th>
                    <th className="py-3 px-4 text-gray-600 dark:text-gray-300 font-semibold bg-gray-50 dark:bg-gray-700/50">Diagnosis</th>
                    <th className="py-3 px-4 text-gray-600 dark:text-gray-300 font-semibold bg-gray-50 dark:bg-gray-700/50 rounded-tr w-32">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map(rep => (
                    <tr key={rep.id} className="border-b dark:border-gray-700 border-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                        {new Date(rep.exportDate || rep.id).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{rep.patientName || "Unknown"}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{rep.disease || "N/A"}</td>
                      <td className="py-3 px-4">
                        <button 
                          onClick={() => navigate('/doctor-printlayout', { state: rep })}
                          className="text-primary hover:text-blue-600 font-medium text-sm border border-primary px-3 py-1 rounded hover:bg-blue-50 dark:hover:bg-gray-800 transition"
                        >
                          View / Print
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  const { patientName, age, address, disease, medicines, injections, date, description } = reportData;

  const handleExportPDF = async () => {
    const element = reportRef.current;
    if (!element) return;
    
    try {
      const canvas = await html2canvas(element, { 
        scale: 2, 
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${patientName.replace(/\s+/g, '_')}_Medical_Report.pdf`);

      // Save to history if not already saved
      if (!isSaved) {
        const savedReports = JSON.parse(localStorage.getItem('reports_history') || '[]');
        const newReport = { 
          ...reportData, 
          id: Date.now(), 
          exportDate: new Date().toISOString(),
          isSaved: true 
        };
        localStorage.setItem('reports_history', JSON.stringify([newReport, ...savedReports]));
        setIsSaved(true);
        navigate('.', { replace: true, state: newReport });
      }

    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  return (
    <div className="w-[100%] bg-gray-100 min-h-screen py-10 flex flex-col items-center overflow-auto print:bg-white print:py-0">
       <div className="mb-6 flex gap-4 print:hidden">
         <button 
            onClick={() => navigate('/doctor-printlayout')} // navigate without state to show history
            className="px-6 py-3 bg-gray-600 text-white rounded-full font-medium hover:bg-gray-700 transition shadow-lg flex items-center gap-2"
          >
            ← Back to History
          </button>
         <button 
            onClick={handleExportPDF}
            className="px-8 py-3 bg-red-600 text-white rounded-full font-medium hover:bg-red-700 transition shadow-lg flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export to PDF
          </button>
       </div>
       
       {/* A4 Report Content */}
       <div ref={reportRef} className="bg-white text-black p-[20mm] shadow-2xl w-[210mm] min-h-[297mm] print:shadow-none print:w-auto print:min-h-0 print:m-0 print:p-0">
         <div className="text-center border-b-2 border-gray-800 pb-4 mb-8">
            <h1 className="text-3xl font-bold uppercase tracking-wider text-gray-900">Medical Treatment Report</h1>
            <p className="text-gray-600 mt-2 text-lg">Navgeevan Multispeciality Hospital</p>
          </div>
          
          <div className="flex justify-between mb-8 text-lg">
            <div>
              <p className="font-semibold text-gray-700">Patient Details:</p>
              <p className="mt-2 text-gray-900 font-medium">
                Name: <span className="font-normal border-b border-gray-400 px-2">{patientName || " "}</span>
                <span className="ml-6">Age: <span className="font-normal border-b border-gray-400 px-2">{age || " "}</span></span>
              </p>
              <p className="mt-2 text-gray-900 font-medium">
                Address: <span className="font-normal border-b border-gray-400 px-2">{address || " "}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-700">Report Details:</p>
              <p className="mt-2 text-gray-900 font-medium">Date: <span className="font-normal border-b border-gray-400 px-2">{date ? new Date(date).toLocaleString() : " "}</span></p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 border-b border-gray-300 pb-2 mb-4 bg-gray-100 px-3 py-1">Diagnosis</h3>
            <p className="text-gray-800 text-lg font-medium px-3">{disease || "No diagnosis selected"}</p>
          </div>

          <div className="mb-8 flex flex-col gap-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 border-b border-gray-300 pb-2 mb-4 bg-gray-100 px-3 py-1">Prescribed Medicines</h3>
              <p className="text-gray-800 text-lg font-medium px-3 leading-relaxed">
                {medicines?.length > 0 ? medicines.join(", ") : "No medicine selected"}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 border-b border-gray-300 pb-2 mb-4 bg-gray-100 px-3 py-1">Prescribed Injections</h3>
              <p className="text-gray-800 text-lg font-medium px-3 leading-relaxed">
                {injections?.length > 0 ? injections.join(", ") : "No injection selected"}
              </p>
            </div>
          </div>

          <div className="mb-10 min-h-[250px]">
            <h3 className="text-xl font-bold text-gray-900 border-b border-gray-300 pb-2 mb-4 bg-gray-100 px-3 py-1">Treatment Description</h3>
            <p className="whitespace-pre-wrap text-lg text-gray-800 px-3 leading-relaxed">{description || "No description provided."}</p>
          </div>

          <div className="mt-24 flex justify-end">
            <div className="text-center">
              <p className="border-b-2 border-gray-900 w-48 mb-2"></p>
              <p className="text-lg font-bold text-gray-900">Doctor's Signature</p>
            </div>
          </div>
       </div>
    </div>
  );
};

export default PrintLayout;
