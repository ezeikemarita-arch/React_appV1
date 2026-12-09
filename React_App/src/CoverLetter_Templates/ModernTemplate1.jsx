
function ModernTemplate1({ formData }) {
  return (
    <div className="w-full min-h-[1123px] bg-white text-gray-800 max-w-full overflow-hidden break-words shadow-xl rounded-lg">

      {/* HEADER */}
      <div className="bg-[#080D2B] text-white px-10 py-12">
        <h1 className="text-4xl font-bold tracking-wide">
          {formData.fullName || "Your Full Name"}
        </h1>

        <p className="text-blue-300 text-sm uppercase tracking-[3px] mt-3">
          {formData.jobTitle || "Professional Applicant"}
        </p>

        {/* <div className="flex flex-wrap gap-x-5 gap-y-2 mt-7 text-xs text-gray-300">
          {formData.email && <span>{formData.email}</span>}
          {formData.phoneNumber && <span>{formData.phoneNumber}</span>}
          {formData.location && <span>{formData.location}</span>}
        </div>

        
        <div className="flex flex-wrap gap-5 mt-3 text-xs text-blue-300">
          {formData.linkedIn && <span>{formData.linkedIn}</span>}
          {formData.portfolio && <span>{formData.portfolio}</span>}
        </div> */}
      </div>




      {/* LETTER BODY */}
      <div className="px-10 py-10">

        <p className="text-sm text-gray-500 mb-8">
          {formData.date || "Date"}
        </p>

        {/* RECIPIENT */}
        <div className="text-sm leading-6 mb-8">
          {formData.recipientName && (
            <p className="font-bold">{formData.recipientName}</p>
          )}
          {formData.recipientTitle && <p>{formData.recipientTitle}</p>}
          {formData.companyName && (
            <p className="font-semibold">{formData.companyName}</p>
          )}
          {formData.companyAddress && <p>{formData.companyAddress}</p>}

          {!formData.recipientName &&
            !formData.recipientTitle &&
            !formData.companyName &&
            !formData.companyAddress && (
              <p className="text-gray-400">
                Recipient information will appear here.
              </p>
            )}
        </div>

        <p className="text-sm font-medium mb-6">
          Dear {formData.recipientName || "Hiring Manager"},
        </p>

        <p className="text-sm font-bold text-[#080D2B] mb-6">
          Re: Application for {formData.jobTitle || "[Job Title]"}
        </p>

        {/* OPENING */}
        <p className="text-sm leading-8 mb-6 whitespace-pre-wrap break-words">
          {formData.openingParagraph ||
            "Your opening paragraph will appear here."}
        </p>

        {/* BODY PARAGRAPHS */}
        {formData.bodyParagraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-sm leading-8 mb-6 whitespace-pre-wrap break-words"
          >
            {paragraph ||
              `Your body paragraph ${index + 1} will appear here.`}
          </p>
        ))}

        {/* CLOSING */}
        <p className="text-sm leading-8 mb-8 whitespace-pre-wrap break-words">
          {formData.closingParagraph ||
            "Your closing paragraph will appear here."}
        </p>

        {/* SIGNATURE */}
        <div className="text-sm leading-7">
          <p>Yours sincerely,</p>
          <p className="font-bold text-[#080D2B] mt-4">
            {formData.fullName || "Your Full Name"}
          </p>
        </div>

      </div>
    </div>
  );
}

export default ModernTemplate1;
