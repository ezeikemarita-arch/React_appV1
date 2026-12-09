import Header from '../Home_Components/Header';
import { useState } from "react";

// Modern Templates
import ModernTemplate1 from "../CoverLetter_Templates/ModernTemplate1";
import ModernTemplate2 from "../CoverLetter_Templates/ModernTemplate2";
import ModernTemplate3 from "../CoverLetter_Templates/ModernTemplate3";

// Professional Templates
import ProfessionalTemplate1 from "../CoverLetter_Templates/ProfessionalTemplate1";
import ProfessionalTemplate2 from "../CoverLetter_Templates/ProfessionalTemplate2";
import ProfessionalTemplate3 from "../CoverLetter_Templates/ProfessionalTemplate3";

// Graduate Templates
import GraduateTemplate1 from "../CoverLetter_Templates/GraduateTemplate1";
import GraduateTemplate2 from "../CoverLetter_Templates/GraduateTemplate2";
import GraduateTemplate3 from "../CoverLetter_Templates/GraduateTemplate3";


function CoverLetterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    location: "",
    linkedIn: "",
    portfolio: "",
    date: new Date().toISOString().split("T")[0],

    recipientName: "",
    recipientTitle: "",
    companyName: "",
    companyAddress: "",

    jobTitle: "",
    openingParagraph: "",
    bodyParagraphs: [""],
    closingParagraph: "",
  });

  const [selectedTemplate, setSelectedTemplate] = useState("ModernTemplate1");

  const isModern = selectedTemplate.startsWith("Modern");
  const isProfessional = selectedTemplate.startsWith("Professional");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBodyChange = (index, value) => {
    const updatedParagraphs = [...formData.bodyParagraphs];
    updatedParagraphs[index] = value;

    setFormData((prev) => ({
      ...prev,
      bodyParagraphs: updatedParagraphs,
    }));
  };

  const addParagraph = () => {
    setFormData((prev) => ({
      ...prev,
      bodyParagraphs: [...prev.bodyParagraphs, ""],
    }));
  };

  const removeParagraph = (index) => {
    if (formData.bodyParagraphs.length === 1) return;

    setFormData((prev) => ({
      ...prev,
      bodyParagraphs: prev.bodyParagraphs.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const handleDownload = () => {
    window.print();
  };


  const [isTemplateOpen, setIsTemplateOpen] = useState(false);

  return (
    <>
    <Header/>

    <main className="bg-[#F3F4F6] min-h-screen px-4 sm:px-6 py-6 mt-15">

      {/* PAGE HEADER */}
      <div className="max-w-7xl mx-auto mb-6 ">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#080D2B]">
          Cover Letter Builder
        </h1>

        <p className="text-gray-500 mt-2">
          Create a professional cover letter for your next job application.
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start md:gap-6 gap-20">

        {/* FORM SECTION */}
        <section className="w-full lg:w-1/2 min-w-0 bg-white p-4 sm:p-6 rounded-xl shadow-md">

          {/* PERSONAL INFORMATION */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-[#080D2B] mb-4">
              Personal Information
            </h2>

            <div className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name 
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address 
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Location
                </label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, Country"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  LinkedIn URL (Optional)
                </label>

                <input
                  type="url"
                  name="linkedIn"
                  value={formData.linkedIn}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Portfolio URL (Optional)
                </label>

                <input
                  type="url"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Date
                </label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

            </div>
          </div>

          {/* RECIPIENT INFORMATION */}
          <div className="mb-8 border-t pt-6">
            <h2 className="text-lg font-bold text-[#080D2B] mb-4">
              Recipient Information
            </h2>

            <div className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Recipient's Name
                </label>

                <input
                  type="text"
                  name="recipientName"
                  value={formData.recipientName}
                  onChange={handleChange}
                  placeholder="Hiring Manager's Name"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Recipient's Job Title
                </label>

                <input
                  type="text"
                  name="recipientTitle"
                  value={formData.recipientTitle}
                  onChange={handleChange}
                  placeholder="Hiring Manager"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Company Name *
                </label>

                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Company Address
                </label>

                <input
                  type="text"
                  name="companyAddress"
                  value={formData.companyAddress}
                  onChange={handleChange}
                  placeholder="Company address"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
                />
              </div>

            </div>
          </div>

          {/* JOB INFORMATION */}
          <div className="mb-8 border-t pt-6">
            <h2 className="text-lg font-bold text-[#080D2B] mb-4">
              Job Information
            </h2>

            <label className="block text-sm font-medium mb-2">
              Position Applying For *
            </label>

            <input
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
              placeholder="e.g. Frontend Developer"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
            />
          </div>

          {/* LETTER CONTENT */}
          <div className="mb-8 border-t pt-6">
            <h2 className="text-lg font-bold text-[#080D2B] mb-4">
              Cover Letter Content
            </h2>

            <div className="mb-5">
              <label className="block text-sm font-medium mb-2">
                Opening Paragraph *
              </label>

              <textarea
                name="openingParagraph"
                value={formData.openingParagraph}
                onChange={handleChange}
                rows="5"
                placeholder="Introduce yourself and explain why you are applying for this position..."
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600 resize-y"
              />
            </div>

            {/* BODY PARAGRAPHS */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium">
                  Body Paragraphs 
                </label>

                <button
                  type="button"
                  onClick={addParagraph}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  + Add Paragraph
                </button>
              </div>

              {formData.bodyParagraphs.map((paragraph, index) => (
                <div key={index} className="mb-4">

                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm text-gray-600">
                      Paragraph {index + 1}
                    </label>

                    {formData.bodyParagraphs.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeParagraph(index)}
                        className="text-sm text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <textarea
                    value={paragraph}
                    onChange={(e) =>
                      handleBodyChange(index, e.target.value)
                    }
                    rows="5"
                    placeholder="Describe your relevant skills, experience and achievements..."
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600 resize-y"
                  />

                </div>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Closing Paragraph 
              </label>

              <textarea
                name="closingParagraph"
                value={formData.closingParagraph}
                onChange={handleChange}
                rows="5"
                placeholder="Thank the employer and express your interest in an interview..."
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600 resize-y"
              />
            </div>

          </div>

        </section>

        {/* LIVE PREVIEW SECTION */}
        <section className="w-full lg:w-1/2 min-w-0">

          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-md mb-5">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

              <h2 className="text-lg font-bold text-[#080D2B]">
                Live Preview
              </h2>

              <button
                type="button"
                onClick={handleDownload}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg"
              >
                Download PDF
              </button>

            </div>

            {/* TEMPLATE SELECTOR */}
            <div className="mt-5">
              <label className="block text-sm font-medium mb-2">
                Choose Template
              </label>

              <div className="relative w-full">

                {/* DROPDOWN BUTTON */}
                <button
                  type="button"
                  onClick={() => setIsTemplateOpen(!isTemplateOpen)}
                  className="w-full flex items-center justify-between bg-[#0B102B] text-white px-5 py-4 rounded-xl shadow-md hover:bg-[#17234A] transition-all duration-300"
                >
                  <span className="font-medium">
                    {selectedTemplate.replace(/([A-Z])/g, " $1").trim()}
                  </span>

                  <span className={`transition-transform duration-300 ${
                    isTemplateOpen ? "rotate-180" : ""
                  }`}>
                    ▼
                  </span>
                </button>

                {/* DROPDOWN MENU */}
                {isTemplateOpen && (
                  <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden max-h-80 overflow-y-auto">

                    {/* MODERN */}
                    <div className="px-4 py-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
                        Modern Templates
                      </h3>

                      {["ModernTemplate1", "ModernTemplate2", "ModernTemplate3"].map((template, index) => (
                        <button
                          key={template}
                          type="button"
                          onClick={() => {
                            setSelectedTemplate(template);
                            setIsTemplateOpen(false);
                          }}
                          className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all ${
                            selectedTemplate === template
                              ? "bg-[#0B102B] text-white shadow-md"
                              : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                          }`}
                        >
                          Modern Template {index + 1}
                        </button>
                      ))}
                    </div>

                    <div className="border-t border-gray-100" />

                    {/* PROFESSIONAL */}
                    <div className="px-4 py-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-purple-600 mb-2">
                        Professional Templates
                      </h3>

                      {["ProfessionalTemplate1", "ProfessionalTemplate2", "ProfessionalTemplate3"].map((template, index) => (
                        <button
                          key={template}
                          type="button"
                          onClick={() => {
                            setSelectedTemplate(template);
                            setIsTemplateOpen(false);
                          }}
                          className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all ${
                            selectedTemplate === template
                              ? "bg-[#0B102B] text-white shadow-md"
                              : "text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                          }`}
                        >
                          Professional Template {index + 1}
                        </button>
                      ))}
                    </div>

                    <div className="border-t border-gray-100" />

                    {/* GRADUATE */}
                    <div className="px-4 py-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                        Graduate Templates
                      </h3>

                      {["GraduateTemplate1", "GraduateTemplate2", "GraduateTemplate3"].map((template, index) => (
                        <button
                          key={template}
                          type="button"
                          onClick={() => {
                            setSelectedTemplate(template);
                            setIsTemplateOpen(false);
                          }}
                          className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all ${
                            selectedTemplate === template
                              ? "bg-[#0B102B] text-white shadow-md"
                              : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                          }`}
                        >
                          Graduate Template {index + 1}
                        </button>
                      ))}
                    </div>

                  </div>
                )}

              </div>
            </div>
          </div>

          


         
          {/* LETTER PREVIEW */}
          <div className="overflow-auto bg-gray-300 p-3 sm:p-5 rounded-xl">
            <div
              id="cover-letter-preview"
              className="mx-auto w-full max-w-[794px] shadow-lg "
            >
              {selectedTemplate === "ModernTemplate1" && (
                <ModernTemplate1 formData={formData} />
              )}

              {selectedTemplate === "ModernTemplate2" && (
                <ModernTemplate2 formData={formData} />
              )}

              {selectedTemplate === "ModernTemplate3" && (
                <ModernTemplate3 formData={formData} />
              )}

              {selectedTemplate === "ProfessionalTemplate1" && (
                <ProfessionalTemplate1 formData={formData} />
              )}

              {selectedTemplate === "ProfessionalTemplate2" && (
                <ProfessionalTemplate2 formData={formData} />
              )}

              {selectedTemplate === "ProfessionalTemplate3" && (
                <ProfessionalTemplate3 formData={formData} />
              )}

              {selectedTemplate === "GraduateTemplate1" && (
                <GraduateTemplate1 formData={formData} />
              )}

              {selectedTemplate === "GraduateTemplate2" && (
                <GraduateTemplate2 formData={formData} />
              )}

              {selectedTemplate === "GraduateTemplate3" && (
                <GraduateTemplate3 formData={formData} />
              )}
            </div>
          </div>
        </section>
      </div>



      {/* PRINT STYLES */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }

          #cover-letter-preview,
          #cover-letter-preview * {
            visibility: visible;
          }

          #cover-letter-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            max-width: none;
            min-height: auto;
            margin: 0;
            padding: 25mm;
            box-shadow: none;
            border-radius: 0;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          @page {
            size: A4;
            margin: 0;
          }
        }
      `}</style>
      
    </main>
    </>
  );
}

export default CoverLetterPage;
