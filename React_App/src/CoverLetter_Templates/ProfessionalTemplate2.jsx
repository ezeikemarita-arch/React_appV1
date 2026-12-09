
function ProfessionalTemplate2({ formData }) {
  return (
    <div className="w-full min-h-[1123px] bg-white text-gray-800 max-w-full overflow-hidden break-words shadow-lg rounded-lg">

      {/* HEADER */}
      <div className="bg-[#252525] text-white px-10 sm:px-12 py-12">

        <div className="flex items-center gap-4">
          <div className="w-1 h-16 bg-[#C6A15B]" />

          <div>
            <p className="text-xs uppercase tracking-[3px] text-[#C6A15B] mb-2">
              Professional Correspondence
            </p>

            <h1 className="text-3xl font-serif font-bold">
              {formData.fullName || "Your Full Name"}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-8 text-xs text-gray-300">
          {formData.email && <span>{formData.email}</span>}
          {formData.phoneNumber && <span>{formData.phoneNumber}</span>}
          {formData.location && <span>{formData.location}</span>}
        </div>

        <div className="flex flex-wrap gap-5 mt-3 text-xs text-[#D6B878]">
          {formData.linkedIn && <span>{formData.linkedIn}</span>}
          {formData.portfolio && <span>{formData.portfolio}</span>}
        </div>
      </div>

      {/* LETTER BODY */}
      <div className="px-10 sm:px-12 py-12">

        {/* DATE */}
        <div className="flex justify-end mb-10">
          <p className="text-sm text-gray-500">
            {formData.date || "Date"}
          </p>
        </div>

        {/* RECIPIENT */}
        <div className="text-sm leading-7 mb-9">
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

        {/* GREETING */}
        <p className="text-sm font-medium mb-7">
          Dear {formData.recipientName || "Hiring Manager"},
        </p>

        {/* SUBJECT */}
        <div className="border-l-4 border-[#C6A15B] pl-4 py-1 mb-8">
          <p className="text-sm font-bold text-gray-900">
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

          <p className="font-bold text-gray-900 mt-5">
            {formData.fullName || "Your Full Name"}
          </p>

          <div className="w-12 h-1 bg-[#C6A15B] mt-3" />
        </div>

      </div>
    </div>
  );
}

export default ProfessionalTemplate2;
