
function ProfessionalTemplate3({ formData }) {
  return (
    <div className="w-full min-h-[1123px] bg-white text-gray-800 max-w-full overflow-hidden break-words shadow-lg rounded-lg">

      {/* TOP ACCENT */}
      <div className="h-3 bg-[#263B53]" />

      {/* HEADER */}
      <div className="px-10 sm:px-12 pt-12 pb-8">

        <div className="flex justify-between items-start gap-6">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#64748B] mb-3">
              Career Application
            </p>

            <h1 className="text-3xl font-serif font-bold text-[#263B53] break-words">
              {formData.fullName || "Your Full Name"}
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              {formData.jobTitle || "Professional Applicant"}
            </p>
          </div>

          <div className="w-14 h-14 shrink-0 border-2 border-[#263B53] rounded-full flex items-center justify-center text-[#263B53] font-serif font-bold text-xl">
            {formData.fullName
              ? formData.fullName.charAt(0).toUpperCase()
              : "Y"}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-2 text-xs text-gray-600">
          {formData.email && <p>{formData.email}</p>}
          {formData.phoneNumber && <p>{formData.phoneNumber}</p>}
          {formData.location && <p>{formData.location}</p>}
          {formData.linkedIn && <p>{formData.linkedIn}</p>}
          {formData.portfolio && <p>{formData.portfolio}</p>}
        </div>

        <div className="border-t border-gray-300 mt-8" />
      </div>

      {/* LETTER BODY */}
      <div className="px-10 sm:px-12 pb-12">

        <div className="flex justify-between items-center mb-9">
          <p className="text-xs uppercase tracking-[2px] font-bold text-[#263B53]">
            Cover Letter
          </p>

          <p className="text-sm text-gray-500">
            {formData.date || "Date"}
          </p>
        </div>

        {/* RECIPIENT */}
        <div className="text-sm leading-7 mb-8">
          {formData.recipientName && (
            <p className="font-bold text-[#263B53]">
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

        {/* GREETING */}
        <p className="text-sm mb-6">
          Dear {formData.recipientName || "Hiring Manager"},
        </p>

        {/* SUBJECT */}
        <div className="bg-[#F1F5F9] px-5 py-4 mb-7">
          <p className="text-sm font-bold text-[#263B53]">
            Re: Application for {formData.jobTitle || "[Job Title]"}
          </p>
        </div>

        {/* OPENING */}
        <p className="text-sm leading-8 mb-7 whitespace-pre-wrap break-words">
          {formData.openingParagraph ||
            "Your opening paragraph will appear here."}
        </p>

        {/* BODY PARAGRAPHS */}
        {formData.bodyParagraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-sm leading-8 mb-7 whitespace-pre-wrap break-words"
          >
            {paragraph ||
              `Your body paragraph ${index + 1} will appear here.`}
          </p>
        ))}

        {/* CLOSING */}
        <p className="text-sm leading-8 mb-9 whitespace-pre-wrap break-words">
          {formData.closingParagraph ||
            "Your closing paragraph will appear here."}
        </p>

        {/* SIGNATURE */}
        <div className="text-sm leading-7">
          <p>Yours sincerely,</p>

          <p className="font-bold text-[#263B53] mt-5">
            {formData.fullName || "Your Full Name"}
          </p>
        </div>

      </div>
    </div>
  );
}

export default ProfessionalTemplate3;
