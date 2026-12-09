
function GraduateTemplate3({ formData }) {
  return (
    <div className="bg-white min-h-[1123px] p-8 sm:p-12 text-gray-700 font-sans max-w-full overflow-hidden break-words shadow-lg rounded-lg">
      {/* HEADER */}
      <div className="border-b-2 border-purple-700 pb-6 mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-purple-900">
          {formData.fullName || "Your Full Name"}
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          {formData.email} 
          {formData.phoneNumber && ` | ${formData.phoneNumber}`}
        </p>

        <p className="text-sm text-gray-500">
          {formData.location}
        </p>

        <div className="flex flex-wrap gap-3 mt-3 text-sm text-purple-700">
          {formData.linkedIn && (
            <span>{formData.linkedIn}</span>
          )}
          {formData.portfolio && (
            <span>{formData.portfolio}</span>
          )}
        </div>
      </div>

      {/* DATE */}
      <p className="text-sm mb-6">
        {formData.date}
      </p>

      {/* RECIPIENT */}
      <div className="mb-7 text-sm leading-6">
        <p className="font-semibold text-gray-900">
          {formData.recipientName}
        </p>
        <p>{formData.recipientTitle}</p>
        <p>{formData.companyName}</p>
        <p>{formData.companyAddress}</p>
      </div>

      {/* SUBJECT */}
      <div className="bg-purple-50 border-l-4 border-purple-700 p-4 mb-7">
        <p className="text-xs uppercase tracking-widest text-purple-700 font-semibold">
          Application for
        </p>
        <h2 className="text-lg font-bold text-purple-950 mt-1">
          {formData.jobTitle || "Job Position"}
        </h2>
      </div>

      {/* LETTER */}
      <div className="text-sm leading-7 space-y-5">
        <p>Dear {formData.recipientName || "Hiring Manager"},</p>

        <p>
          {formData.openingParagraph}
        </p>

        {formData.bodyParagraphs?.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <p>
          {formData.closingParagraph}
        </p>

        <div className="pt-5">
          <p>Yours sincerely,</p>
          <p className="font-bold text-purple-900 mt-4">
            {formData.fullName}
          </p>
        </div>
      </div>
    </div>
  );
}

export default GraduateTemplate3;
