
function ProfessionalTemplate1({ formData }) {
  return (
    <div className="w-full min-h-[1123px] bg-white text-[#222222] font-serif max-w-full overflow-hidden break-words shadow-lg rounded-lg">

      {/* HEADER */}
      <div className="px-12 pt-14 pb-8">
        <h1 className="text-3xl font-bold tracking-wide">
          {formData.fullName || "Your Full Name"}
        </h1>

        <p className="text-sm text-gray-600 mt-3">
          {formData.jobTitle || "Professional Applicant"}
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-6 text-xs text-gray-600">
          {formData.email && <span>{formData.email}</span>}
          {formData.phoneNumber && <span>{formData.phoneNumber}</span>}
          {formData.location && <span>{formData.location}</span>}
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-2 text-xs text-gray-600">
          {formData.linkedIn && <span>{formData.linkedIn}</span>}
          {formData.portfolio && <span>{formData.portfolio}</span>}
        </div>

        <div className="border-b-2 border-gray-800 mt-8" />
      </div>

      {/* LETTER CONTENT */}
      <div className="px-12 pt-5 pb-12">

        {/* DATE */}
        <p className="text-sm mb-9 text-gray-700">
          {formData.date || "Date"}
        </p>

        {/* RECIPIENT */}
        <div className="text-sm leading-7 mb-9">
          {formData.recipientName && (
            <p className="font-bold">{formData.recipientName}</p>
          )}

          {formData.recipientTitle && <p>{formData.recipientTitle}</p>}

          {formData.companyName && (
            <p className="font-bold">{formData.companyName}</p>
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
        <p className="text-sm mb-7">
          Dear {formData.recipientName || "Hiring Manager"},
        </p>

        {/* SUBJECT */}
        <p className="text-sm font-bold underline underline-offset-4 mb-7">
          Re: Application for {formData.jobTitle || "[Job Title]"}
        </p>

        {/* OPENING */}
        <p className="text-sm leading-8 mb-7 whitespace-pre-wrap break-words text-justify">
          {formData.openingParagraph ||
            "Your opening paragraph will appear here."}
        </p>

        {/* BODY PARAGRAPHS */}
        {formData.bodyParagraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-sm leading-8 mb-7 whitespace-pre-wrap break-words text-justify"
          >
            {paragraph ||
              `Your body paragraph ${index + 1} will appear here.`}
          </p>
        ))}

        {/* CLOSING */}
        <p className="text-sm leading-8 mb-9 whitespace-pre-wrap break-words text-justify">
          {formData.closingParagraph ||
            "Your closing paragraph will appear here."}
        </p>

        {/* SIGNATURE */}
        <div className="text-sm leading-7">
          <p>Yours faithfully,</p>

          <p className="font-bold mt-5">
            {formData.fullName || "Your Full Name"}
          </p>
        </div>

      </div>
    </div>
  );
}

export default ProfessionalTemplate1;
