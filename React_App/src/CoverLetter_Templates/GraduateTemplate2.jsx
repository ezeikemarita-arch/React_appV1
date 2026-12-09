
function GraduateTemplate2({ formData }) {
  return (
    <div className="w-full min-h-[1123px] bg-white text-gray-800 max-w-full overflow-hidden break-words shadow-lg rounded-lg">

      {/* HEADER */}
      <div className="px-10 sm:px-12 pt-12 pb-8">

        <div className="flex items-center gap-5">
          <div className="w-3 self-stretch bg-[#15803D] rounded-full" />

          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[3px] font-bold text-[#15803D] mb-3">
              Graduate Professional
            </p>

            <h1 className="text-3xl font-bold text-gray-900 break-words">
              {formData.fullName || "Your Full Name"}
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              {formData.jobTitle || "Graduate Applicant"}
            </p>
          </div>
        </div>

        {/* CONTACT DETAILS */}
        <div className="bg-[#F0FDF4] p-5 mt-8 rounded-lg">
          <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-xs text-gray-600">
            {formData.email && (
              <p className="break-words">{formData.email}</p>
            )}

            {formData.phoneNumber && <p>{formData.phoneNumber}</p>}

            {formData.location && <p>{formData.location}</p>}

            {formData.linkedIn && (
              <p className="break-words">{formData.linkedIn}</p>
            )}

            {formData.portfolio && (
              <p className="break-words">{formData.portfolio}</p>
            )}
          </div>
        </div>

        <div className="border-b border-green-200 mt-8" />
      </div>

      {/* LETTER BODY */}
      <div className="px-10 sm:px-12 pb-12">

        <div className="flex justify-between items-center mb-9">
          <p className="text-xs uppercase tracking-widest font-bold text-[#15803D]">
            Cover Letter
          </p>

          <p className="text-sm text-gray-500">
            {formData.date || "Date"}
          </p>
        </div>

        {/* RECIPIENT */}
        <div className="text-sm leading-7 mb-8">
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

        {/* GREETING */}
        <p className="text-sm mb-6">
          Dear {formData.recipientName || "Hiring Manager"},
        </p>

        {/* SUBJECT */}
        <div className="flex items-center gap-3 mb-7">
          <div className="w-1 h-6 bg-[#15803D]" />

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

          <p className="font-bold text-[#15803D] mt-5">
            {formData.fullName || "Your Full Name"}
          </p>
        </div>

      </div>
    </div>
  );
}

export default GraduateTemplate2;
