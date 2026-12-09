
function GraduateTemplate1({ formData }) {
  return (
    <div className="w-full min-h-[1123px] bg-white text-gray-800 max-w-full overflow-hidden break-words shadow-lg rounded-lg">

      {/* HEADER */}
      <div className="bg-[#EFF6FF] px-10 sm:px-12 pt-12 pb-9">

        <p className="text-xs uppercase tracking-[3px] font-bold text-blue-600 mb-4">
          Graduate Application
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#1E3A8A] break-words">
          {formData.fullName || "Your Full Name"}
        </h1>

        <p className="text-sm text-gray-600 mt-3">
          {formData.jobTitle || "Graduate Applicant"}
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-7 text-xs text-gray-600">
          {formData.email && <span>{formData.email}</span>}
          {formData.phoneNumber && <span>{formData.phoneNumber}</span>}
          {formData.location && <span>{formData.location}</span>}
        </div>

        <div className="flex flex-wrap gap-5 mt-3 text-xs text-blue-700">
          {formData.linkedIn && <span>{formData.linkedIn}</span>}
          {formData.portfolio && <span>{formData.portfolio}</span>}
        </div>

      </div>

      {/* BLUE ACCENT */}
      <div className="h-2 bg-[#2563EB]" />

      {/* LETTER BODY */}
      <div className="px-10 sm:px-12 py-10">

        {/* DATE */}
        <p className="text-sm text-gray-500 mb-9">
          {formData.date || "Date"}
        </p>

        {/* RECIPIENT */}
        <div className="text-sm leading-7 mb-8">
          {formData.recipientName && (
            <p className="font-bold text-[#1E3A8A]">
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
        <div className="border-b-2 border-blue-200 pb-4 mb-7">
          <p className="text-sm font-bold text-[#1E3A8A]">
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

          <p className="font-bold text-[#2563EB] mt-5">
            {formData.fullName || "Your Full Name"}
          </p>
        </div>

      </div>
    </div>
  );
}

export default GraduateTemplate1;
