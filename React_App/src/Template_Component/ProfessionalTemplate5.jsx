
function ProfessionalTemplate5({ formData = {} }) {
  const {
    fullName,
    professionalTitle,
    email,
    phoneNumber,
    location,
    linkedIn,
    portfolio,
    professionalSummary,
    skills = [],
    educations = [],
    workExperience = [],
    certifications = [],
    projects = [],
    languages = [],
  } = formData;

  return (
    <div className="w-[794px] min-h-[1123px] bg-white text-gray-800 shadow-xl flex">

      {/* SIDEBAR */}
      <aside className="w-[255px] bg-[#292929] text-white px-7 py-12">

        <div className="w-20 h-20 rounded-full border-2 border-[#C9A66B] flex items-center justify-center mx-auto text-3xl font-bold text-[#C9A66B]">
          {fullName?.charAt(0)?.toUpperCase() || "?"}
        </div>

        <h1 className="text-xl font-bold text-center mt-6 uppercase tracking-wide">
          {fullName || "Your Name"}
        </h1>

        <p className="text-xs text-center text-[#D2B783] mt-2">
          {professionalTitle || "Professional Title"}
        </p>

        {/* CONTACT */}
        <section className="mt-12">
          <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#D2B783] border-b border-gray-600 pb-3">
            Contact
          </h2>

          <div className="mt-5 space-y-4 text-xs text-gray-300 break-words">
            {email && <p>{email}</p>}
            {phoneNumber && <p>{phoneNumber}</p>}
            {location && <p>{location}</p>}
            {linkedIn && <p>{linkedIn}</p>}
            {portfolio && <p>{portfolio}</p>}
          </div>
        </section>

        {/* SKILLS */}
        {skills.length > 0 && (
          <section className="mt-10">
            <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#D2B783] border-b border-gray-600 pb-3">
              Expertise
            </h2>

            <ul className="mt-5 space-y-4 text-xs text-gray-300">
              {skills.map((skill, index) => (
                <li key={index} className="flex gap-2">
                  <span className="text-[#D2B783]">◆</span>
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* LANGUAGES */}
        {languages.length > 0 && (
          <section className="mt-10">
            <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#D2B783] border-b border-gray-600 pb-3">
              Languages
            </h2>

            <div className="mt-5 space-y-4">
              {languages.map((language) => (
                <div key={language.id}>
                  <p className="text-xs font-semibold text-white">
                    {language.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {language.proficiency}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 px-9 py-12">

        {/* SUMMARY */}
        {professionalSummary && (
          <section>
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#292929]">
              Executive Profile
            </h2>

            <div className="w-16 h-1 bg-[#C9A66B] mt-3 mb-5"></div>

            <p className="text-sm leading-7 text-gray-600">
              {professionalSummary}
            </p>
          </section>
        )}

        {/* EXPERIENCE */}
        {workExperience.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#292929]">
              Career History
            </h2>

            <div className="w-16 h-1 bg-[#C9A66B] mt-3 mb-6"></div>

            <div className="space-y-7">
              {workExperience.map((work) => (
                <div key={work.id}>
                  <h3 className="font-bold text-sm text-gray-800">
                    {work.jobTitle}
                  </h3>

                  <p className="text-xs font-semibold text-[#A17D43] mt-1">
                    {work.company}
                    {work.employmentType && ` | ${work.employmentType}`}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {work.location}
                    {work.startDate && ` | ${work.startDate}`}
                    {work.endDate && ` - ${work.endDate}`}
                  </p>

                  <p className="text-xs leading-6 text-gray-600 mt-3 whitespace-pre-line">
                    {work.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EDUCATION */}
        {educations.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#292929]">
              Education
            </h2>

            <div className="w-16 h-1 bg-[#C9A66B] mt-3 mb-6"></div>

            <div className="space-y-5">
              {educations.map((education) => (
                <div key={education.id}>
                  <h3 className="font-bold text-sm">
                    {education.qualification}
                  </h3>

                  <p className="text-xs text-[#A17D43] mt-1">
                    {education.name}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {education.fieldOfStudy}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {education.startDate}
                    {education.graduationDate &&
                      ` - ${education.graduationDate}`}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {projects.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#292929]">
              Selected Projects
            </h2>

            <div className="w-16 h-1 bg-[#C9A66B] mt-3 mb-6"></div>

            <div className="space-y-5">
              {projects.map((project) => (
                <div key={project.id}>
                  <h3 className="font-bold text-sm">
                    {project.name}
                  </h3>

                  <p className="text-xs leading-6 text-gray-600 mt-2 whitespace-pre-line">
                    {project.description}
                  </p>

                  {project.technologies && (
                    <p className="text-xs text-[#A17D43] mt-2">
                      {project.technologies}
                    </p>
                  )}

                  {project.projectUrl && (
                    <p className="text-xs text-blue-700 mt-1 break-all">
                      {project.projectUrl}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CERTIFICATIONS */}
        {certifications.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#292929]">
              Certifications
            </h2>

            <div className="w-16 h-1 bg-[#C9A66B] mt-3 mb-6"></div>

            <div className="space-y-4">
              {certifications.map((certification) => (
                <div key={certification.id}>
                  <h3 className="font-bold text-sm">
                    {certification.name}
                  </h3>

                  <p className="text-xs text-[#A17D43] mt-1">
                    {certification.organisation}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {certification.issueDate}
                  </p>

                  {certification.credentialUrl && (
                    <p className="text-xs text-blue-700 mt-1 break-all">
                      {certification.credentialUrl}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}

export default ProfessionalTemplate5;
