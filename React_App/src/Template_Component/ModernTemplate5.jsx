
function ModernTemplate5({ formData = {} }) {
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
    <div className="bg-white text-slate-800 w-[794px] min-h-[1123px] shadow-xl flex">

      {/* LEFT SIDEBAR */}
      <aside className="w-[265px] bg-[#101A35] text-white px-7 py-12">

        <div className="w-24 h-24 rounded-full border-4 border-[#C5A46D] mx-auto mb-6 flex items-center justify-center text-3xl font-bold text-[#C5A46D]">
          {fullName?.charAt(0)?.toUpperCase() || "?"}
        </div>

        <h1 className="text-xl font-bold text-center uppercase tracking-wide">
          {fullName || "Your Name"}
        </h1>

        <p className="text-sm text-center text-[#C5A46D] mt-2">
          {professionalTitle || "Professional Title"}
        </p>

        {/* CONTACT */}
        <section className="mt-12">
          <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#C5A46D] border-b border-slate-500 pb-3">
            Contact
          </h2>

          <div className="mt-5 space-y-4 text-xs text-slate-200 break-words">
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
            <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#C5A46D] border-b border-slate-500 pb-3">
              Skills
            </h2>

            <ul className="mt-5 space-y-3 text-xs text-slate-200">
              {skills.map((skill, index) => (
                <li key={index} className="flex gap-2">
                  <span className="text-[#C5A46D]">◆</span>
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* LANGUAGES */}
        {languages.length > 0 && (
          <section className="mt-10">
            <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#C5A46D] border-b border-slate-500 pb-3">
              Languages
            </h2>

            <div className="mt-5 space-y-3 text-xs text-slate-200">
              {languages.map((language) => (
                <div key={language.id}>
                  <p className="font-semibold">{language.name}</p>
                  <p className="text-slate-400 mt-1">
                    {language.proficiency}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

      </aside>

      {/* RIGHT CONTENT */}
      <main className="flex-1 px-9 py-12">

        {/* PROFILE */}
        {professionalSummary && (
          <section>
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#101A35]">
              Profile
            </h2>

            <div className="w-14 h-1 bg-[#C5A46D] mt-2 mb-5"></div>

            <p className="text-sm leading-7 text-slate-600">
              {professionalSummary}
            </p>
          </section>
        )}

        {/* WORK EXPERIENCE */}
        {workExperience.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#101A35]">
              Work Experience
            </h2>

            <div className="w-14 h-1 bg-[#C5A46D] mt-2 mb-6"></div>

            <div className="space-y-7">
              {workExperience.map((work) => (
                <div key={work.id}>
                  <h3 className="font-bold text-sm text-slate-800">
                    {work.jobTitle}
                  </h3>

                  <p className="text-xs font-semibold text-[#A17B42] mt-1">
                    {work.company}
                    {work.employmentType && ` | ${work.employmentType}`}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    {work.location}
                    {work.startDate && ` | ${work.startDate}`}
                    {work.endDate && ` - ${work.endDate}`}
                  </p>

                  <p className="text-xs leading-6 text-slate-600 mt-3 whitespace-pre-line">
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
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#101A35]">
              Education
            </h2>

            <div className="w-14 h-1 bg-[#C5A46D] mt-2 mb-6"></div>

            <div className="space-y-6">
              {educations.map((education) => (
                <div key={education.id}>
                  <h3 className="font-bold text-sm text-slate-800">
                    {education.qualification}
                  </h3>

                  <p className="text-xs text-[#A17B42] font-semibold mt-1">
                    {education.name}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    {education.fieldOfStudy}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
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
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#101A35]">
              Projects
            </h2>

            <div className="w-14 h-1 bg-[#C5A46D] mt-2 mb-6"></div>

            <div className="space-y-5">
              {projects.map((project) => (
                <div key={project.id}>
                  <h3 className="font-bold text-sm text-slate-800">
                    {project.name}
                  </h3>

                  <p className="text-xs leading-6 text-slate-600 mt-2 whitespace-pre-line">
                    {project.description}
                  </p>

                  {project.technologies && (
                    <p className="text-xs text-[#A17B42] mt-2">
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
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#101A35]">
              Certifications
            </h2>

            <div className="w-14 h-1 bg-[#C5A46D] mt-2 mb-6"></div>

            <div className="space-y-4">
              {certifications.map((certification) => (
                <div key={certification.id}>
                  <h3 className="font-bold text-sm text-slate-800">
                    {certification.name}
                  </h3>

                  <p className="text-xs text-[#A17B42] mt-1">
                    {certification.organisation}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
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

export default ModernTemplate5;
