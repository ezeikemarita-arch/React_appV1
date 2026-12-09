
function ModernTemplate3({ formData }) {
  return (
    <div className="w-full min-h-[1123px] bg-white text-gray-800 max-w-full overflow-hidden break-words shadow-lg rounded-lg">

      {/* HEADER */}
      <div className="px-10 pt-12">
        <div className="flex justify-between items-start gap-6">

          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[4px] text-[#0F766E] font-bold mb-4">
              Professional Correspondence
            </p>

            <h1 className="text-3xl font-bold text-gray-900 break-words">
              {formData.fullName || "Your Full Name"}
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              {formData.jobTitle || "Job Applicant"}
            </p>
          </div>

          <div className="w-12 h-12 shrink-0 rounded-full bg-[#0F766E] flex items-center justify-center text-white text-lg font-bold">
            {formData.fullName
              ? formData.fullName.charAt(0).toUpperCase()
              : "Y"}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-7 text-xs text-gray-500">
          {formData.email && <span>{formData.email}</span>}
          {formData.phoneNumber && <span>{formData.phoneNumber}</span>}
          {formData.location && <span>{formData.location}</span>}
        </div>

        <div className="flex flex-wrap gap-5 mt-2 text-xs text-[#0F766E]">
          {formData.linkedIn && <span>{formData.linkedIn}</span>}
          {formData.portfolio && <span>{formData.portfolio}</span>}
        </div>

        <div className="h-[2px] bg-[#0F766E] mt-8" />
      </div>

      {/* LETTER BODY */}
      <div className="px-10 py-10">

        <div className="flex justify-between items-center mb-9">
          <p className="text-xs uppercase tracking-widest font-semibold text-gray-400">
            Cover Letter
          </p>

          <p className="text-sm text-gray-500">
            {formData.date || "Date"}
          </p>
        </div>

        {/* RECIPIENT */}
        <div className="text-sm leading-6 mb-8">
          {formData.recipientName && (
            <p className="font-bold text-gray-900">
              {formData.recipientName}
            </p>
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

        <p className="text-sm mb-6">
          Dear {formData.recipientName || "Hiring Manager"},
        </p>

        <div className="bg-[#F0FDFA] border-l-4 border-[#0F766E] px-5 py-4 mb-7">
          <p className="text-sm font-bold text-[#115E59]">
            Re: Application for {formData.jobTitle || "[Job Title]"}
          </p>
        </div>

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

          <p className="font-bold text-[#0F766E] mt-4">
            {formData.fullName || "Your Full Name"}
          </p>
        </div>

      </div>
    </div>
  );
}

export default ModernTemplate3;
