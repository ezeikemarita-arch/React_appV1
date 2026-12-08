
function ModernTemplate2({ formData }) {
  return (
    <div className="w-full min-h-[1123px] bg-white flex text-gray-800 max-w-full overflow-hidden break-words">

      {/* LEFT SIDEBAR */}
      <div className="w-[30%] bg-[#172B3A] text-white px-6 py-12">
        <div className="w-12 h-1 bg-[#60A5FA] mb-8" />

        <h1 className="text-2xl font-bold break-words">
          {formData.fullName || "Your Full Name"}
        </h1>

        <p className="text-xs text-blue-300 mt-3 uppercase tracking-wider">
          {formData.professionalTitle || "Professional Title"}
        </p>

        <div className="mt-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-5">
            Contact
          </h2>

          {formData.email && (
            <p className="text-xs leading-5 mb-4 break-words">
              {formData.email}
            </p>
          )}

          {formData.phoneNumber && (
            <p className="text-xs leading-5 mb-4">
              {formData.phoneNumber}
            </p>
          )}

          {formData.location && (
            <p className="text-xs leading-5 mb-4">
              {formData.location}
            </p>
          )}

          {formData.linkedIn && (
            <p className="text-xs leading-5 mb-4 break-words">
              {formData.linkedIn}
            </p>
          )}

          {formData.portfolio && (
            <p className="text-xs leading-5 mb-4 break-words">
              {formData.portfolio}
            </p>
          )}
        </div>

        <div className="mt-12 border-t border-gray-600 pt-6">
          <p className="text-xs text-gray-400 uppercase tracking-widest">
            Application
          </p>
          <p className="text-sm font-semibold mt-3 break-words">
            {formData.jobTitle || "Position"}
          </p>
        </div>
      </div>

      {/* RIGHT LETTER SECTION */}
      <div className="w-[70%] px-7 py-12 sm:px-10">

        <div className="flex justify-end mb-12">
          <p className="text-xs text-gray-500">
            {formData.date || "Date"}
          </p>
        </div>

        {/* RECIPIENT */}
        <div className="text-sm leading-6 mb-10">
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

        <p className="text-sm font-semibold mb-6">
          Dear {formData.recipientName || "Hiring Manager"},
        </p>

        <div className="border-l-4 border-[#60A5FA] pl-4 mb-7">
          <p className="text-sm font-bold text-[#172B3A]">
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
          <p className="font-bold text-[#172B3A] mt-4">
            {formData.fullName || "Your Full Name"}
          </p>
        </div>

      </div>
    </div>
  );
}

export default ModernTemplate2;
