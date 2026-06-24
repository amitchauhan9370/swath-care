import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';

const diseaseMedicineMap = {
  "Common Cold / Flu": ["Paracetamol", "Cetirizine", "Ibuprofen", "Cough Syrup", "Vitamin C"],
  "COVID-19": ["Paxlovid", "Remdesivir", "Dexamethasone", "Zinc Supplements", "Azithromycin"],
  "Malaria": ["Artemether-Lumefantrine", "Chloroquine", "Quinine", "Primaquine", "Doxycycline"],
  "Dengue": ["Paracetamol", "IV Fluids", "Electrolytes", "Platelet Transfusion", "Ondansetron"],
  "Typhoid Fever": ["Ciprofloxacin", "Azithromycin", "Ceftriaxone", "Paracetamol", "Amoxicillin"],
  "Diabetes Type 2": ["Metformin", "Glimepiride", "Sitagliptin", "Insulin", "Empagliflozin"],
  "Hypertension": ["Amlodipine", "Losartan", "Telmisartan", "Atenolol", "Hydrochlorothiazide"],
  "Asthma": ["Salbutamol Inhaler", "Budesonide", "Montelukast", "Fluticasone", "Formoterol"],
  "Migraine": ["Sumatriptan", "Naproxen", "Ibuprofen", "Propranolol", "Amitriptyline"],
  "Arthritis": ["Diclofenac", "Naproxen", "Methotrexate", "Prednisolone", "Meloxicam"],
};

const diseaseInjectionMap = {
  "Common Cold / Flu": ["Not Required"],
  "COVID-19": ["Remdesivir IV", "Tocilizumab IV", "Dexamethasone IV", "Enoxaparin SubQ"],
  "Malaria": ["Artesunate IV/IM", "Artemether IM", "Quinine IV"],
  "Dengue": ["IV Paracetamol", "Normal Saline (IV fluid)", "Ringer's Lactate (IV fluid)"],
  "Typhoid Fever": ["Ceftriaxone IV/IM", "Cefotaxime IV/IM", "Ampicillin IV"],
  "Diabetes Type 2": ["Short-acting Insulin", "Rapid-acting Insulin", "Long-acting Insulin"],
  "Hypertension": ["Labetalol IV", "Nitroglycerin IV", "Sodium Nitroprusside IV"],
  "Asthma": ["Hydrocortisone IV", "Methylprednisolone IV", "Magnesium Sulfate IV", "Epinephrine IM"],
  "Migraine": ["Sumatriptan SubQ", "Metoclopramide IV", "Ketorolac IM/IV"],
  "Arthritis": ["Intra-articular Corticosteroid", "Adalimumab SubQ", "Infliximab IV"],
};

const diseasesList = Object.keys(diseaseMedicineMap);

const Report = () => {
  const navigate = useNavigate();

  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [disease, setDisease] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [injections, setInjections] = useState([]);
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const handleDiseaseChange = (e) => {
    setDisease(e.target.value);
    setMedicines([]); // reset medicines when disease changes
    setInjections([]); // reset injections
  };

  const handleMedicineChange = (med) => {
    setMedicines((prev) => 
      prev.includes(med) ? prev.filter(m => m !== med) : [...prev, med]
    );
  };

  const handleInjectionChange = (inj) => {
    setInjections((prev) => 
      prev.includes(inj) ? prev.filter(i => i !== inj) : [...prev, inj]
    );
  };

  const handleGenerateReport = () => {
    if (!patientName.trim() || !age || !disease || !date || !address.trim()) {
      toast.error("Please fill all required fields: Name, Age, Address, Disease, and Date.");
      return;
    }

    const reportData = {
      patientName,
      age,
      address,
      disease,
      medicines,
      injections,
      date,
      description
    };
    navigate("/doctor-printlayout", { state: reportData });
  };

  const availableMedicines = disease ? diseaseMedicineMap[disease] : [];
  const availableInjections = disease ? diseaseInjectionMap[disease] : [];

  return (
    <div className="w-full max-w-6xl m-5">
      <p className="mb-3 text-lg font-medium dark:text-gray-200">Patient Treatment Report Form</p>
      
      <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded p-6 text-sm mb-5">
        <div className="flex flex-col gap-4 max-w-2xl">
          
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <div className="flex flex-col gap-1 w-full sm:w-2/3">
              <label className="text-gray-600 dark:text-gray-300 font-medium">Patient Name</label>
              <input 
                type="text" 
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="border dark:border-gray-600 rounded px-3 py-2 bg-transparent dark:text-white outline-primary"
                placeholder="Enter Patient Name"
              />
            </div>
            <div className="flex flex-col gap-1 w-full sm:w-1/3">
              <label className="text-gray-600 dark:text-gray-300 font-medium">Age</label>
              <input 
                type="number" 
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="border dark:border-gray-600 rounded px-3 py-2 bg-transparent dark:text-white outline-primary"
                placeholder="Age"
                min="0"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1 w-full">
            <label className="text-gray-600 dark:text-gray-300 font-medium">Patient Address</label>
            <input 
              type="text" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border dark:border-gray-600 rounded px-3 py-2 bg-transparent dark:text-white outline-primary"
              placeholder="Enter Patient Address"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <div className="flex flex-col gap-1 w-full sm:w-1/2">
              <label className="text-gray-600 dark:text-gray-300 font-medium">Disease / Diagnosis</label>
              <select 
                value={disease}
                onChange={handleDiseaseChange}
                className="border dark:border-gray-600 rounded px-3 py-2 bg-transparent dark:text-white outline-primary"
              >
                <option value="" className="text-gray-500">Select a disease</option>
                {diseasesList.map((d, i) => (
                  <option key={i} value={d} className="text-black">{d}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1 w-full sm:w-1/2">
              <label className="text-gray-600 dark:text-gray-300 font-medium">Date & Time</label>
              <input 
                type="datetime-local" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border dark:border-gray-600 rounded px-3 py-2 bg-transparent dark:text-white outline-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-600 dark:text-gray-300 font-medium">Prescribed Medicines</label>
            <div className={`border dark:border-gray-600 rounded px-3 py-3 bg-transparent ${!disease ? 'text-gray-400 dark:text-gray-500' : 'dark:text-white'}`}>
              {!disease ? (
                <span>Select a disease first to see medicines</span>
              ) : (
                <div className="flex flex-wrap gap-4">
                  {availableMedicines.map((m, i) => (
                    <label key={i} className="flex items-center gap-2 cursor-pointer border dark:border-gray-600 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                      <input 
                        type="checkbox" 
                        className="accent-primary w-4 h-4 cursor-pointer"
                        checked={medicines.includes(m)}
                        onChange={() => handleMedicineChange(m)}
                      />
                      <span>{m}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-600 dark:text-gray-300 font-medium">Prescribed Injections</label>
            <div className={`border dark:border-gray-600 rounded px-3 py-3 bg-transparent ${!disease ? 'text-gray-400 dark:text-gray-500' : 'dark:text-white'}`}>
              {!disease ? (
                <span>Select a disease first to see injections</span>
              ) : (
                <div className="flex flex-wrap gap-4">
                  {availableInjections.map((inj, i) => (
                    <label key={i} className="flex items-center gap-2 cursor-pointer border dark:border-gray-600 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                      <input 
                        type="checkbox" 
                        className="accent-primary w-4 h-4 cursor-pointer"
                        checked={injections.includes(inj)}
                        onChange={() => handleInjectionChange(inj)}
                      />
                      <span>{inj}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-600 dark:text-gray-300 font-medium">Treatment & Medicine Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border dark:border-gray-600 rounded px-3 py-2 bg-transparent dark:text-white h-40 resize-none outline-primary"
              placeholder="Describe the treatment and any additional medicine instructions..."
            ></textarea>
          </div>

          <button 
            onClick={handleGenerateReport}
            className="bg-primary text-white px-8 py-3 rounded-full mt-4 w-max hover:bg-blue-600 transition"
          >
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Report;
