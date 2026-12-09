
function ProfessionalTemplate6({ formData = {} }) {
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
    <div className="w-[794px] min-h-[1123px] bg-white text-slate-800 shadow-xl">

      {/* HEADER */}
      <header className="bg-[#203B5C] text-white px-12 py-12">
        <div className="border-l-4 border-[#82A9CE] pl-6">
          <h1 className="text-3xl font-bold uppercase tracking-wide">
            {fullName || "Your Name"}
          </h1>

          <p className="text-[#BBD2E8] mt-3 text-sm tracking-widest uppercase">
            {professionalTitle || "Professional Title"}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 text-xs text-slate-200">
          {email && <span>{email}</span>}
          {phoneNumber && <span>{phoneNumber}</span>}
          {location && <span>{location}</span>}
          {linkedIn && <span>{linkedIn}</span>}
          {portfolio && <span>{portfolio}</span>}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="px-12 py-10">

        {/* SUMMARY */}
        {professionalSummary && (
          <section>
            <h2 className="text-base font-bold uppercase tracking-widest text-[#203B5C]">
              Professional Overview
            </h2>

            <div className="h-1 w-12 bg-[#82A9CE] mt-3 mb-5"></div>

            <p className="text-sm leading-7 text-slate-600">
              {professionalSummary}
            </p>
          </section>
        )}

        {/* EXPERIENCE */}
        {workExperience.length > 0 && (
          <section className="mt-9">
            <h2 className="text-base font-bold uppercase tracking-widest text-[#203B5C]">
              Employment History
            </h2>

            <div className="h-1 w-12 bg-[#82A9CE] mt-3 mb-6"></div>

            <div className="space-y-7">
              {workExperience.map((work) => (
                <div key={work.id} className="grid grid-cols-[150px_1fr] gap-5">
                  <div>
                    <p className="text-xs font-semibold text-[#52799F]">
                      {work.startDate}
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      {work.endDate || "Present"}
                    </p>
                  </div>

                  <div className="border-l-2 border-[#D5E2EF] pl-5">
                    <h3 className="font-bold text-sm">
                      {work.jobTitle}
                    </h3>

                    <p className="text-xs text-[#52799F] font-semibold mt-1">
                      {work.company}
                      {work.employmentType && ` | ${work.employmentType}`}
                    </p>

                    {work.location && (
                      <p className="text-xs text-slate-500 mt-1">
                        {work.location}
                      </p>
                    )}

                    <p className="text-xs leading-6 text-slate-600 mt-3 whitespace-pre-line">
                      {work.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TWO COLUMN SECTION */}
        <div className="grid grid-cols-2 gap-10 mt-10">

          {/* LEFT COLUMN */}
          <div>

            {/* EDUCATION */}
            {educations.length > 0 && (
              <section>
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#203B5C]">
                  Education
                </h2>

                <div className="h-1 w-10 bg-[#82A9CE] mt-3 mb-5"></div>

                <div className="space-y-6">
                  {educations.map((education) => (
                    <div key={education.id}>
                      <h3 className="font-bold text-sm">
                        {education.qualification}
                      </h3>

                      <p className="text-xs text-[#52799F] mt-1">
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
              <section className="mt-9">
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#203B5C]">
                  Projects
                </h2>

                <div className="h-1 w-10 bg-[#82A9CE] mt-3 mb-5"></div>

                <div className="space-y-5">
                  {projects.map((project) => (
                    <div key={project.id}>
                      <h3 className="font-bold text-sm">
                        {project.name}
                      </h3>

                      <p className="text-xs leading-6 text-slate-600 mt-2 whitespace-pre-line">
                        {project.description}
                      </p>

                      {project.technologies && (
                        <p className="text-xs text-[#52799F] mt-2">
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

          </div>

          {/* RIGHT COLUMN */}
          <div>

            {/* SKILLS */}
            {skills.length > 0 && (
              <section>
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#203B5C]">
                  Key Skills
                </h2>

                <div className="h-1 w-10 bg-[#82A9CE] mt-3 mb-5"></div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-[#EDF3F8] text-[#345B7E] px-3 py-2 rounded text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* CERTIFICATIONS */}
            {certifications.length > 0 && (
              <section className="mt-9">
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#203B5C]">
                  Certifications
                </h2>

                <div className="h-1 w-10 bg-[#82A9CE] mt-3 mb-5"></div>

                <div className="space-y-5">
                  {certifications.map((certification) => (
                    <div key={certification.id}>
                      <h3 className="font-bold text-xs">
                        {certification.name}
                      </h3>

                      <p className="text-xs text-[#52799F] mt-1">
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

            {/* LANGUAGES */}
            {languages.length > 0 && (
              <section className="mt-9">
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#203B5C]">
                  Languages
                </h2>

                <div className="h-1 w-10 bg-[#82A9CE] mt-3 mb-5"></div>

                <div className="space-y-4">
                  {languages.map((language) => (
                    <div key={language.id}>
                      <p className="text-xs font-semibold">
                        {language.name}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {language.proficiency}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}

export default ProfessionalTemplate6;
