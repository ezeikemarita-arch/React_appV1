
function ModernTemplate6({ formData = {} }) {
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
      <header className="bg-[#123C46] text-white px-12 py-12">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-[#2A7F80] flex items-center justify-center text-3xl font-bold text-white">
            {fullName?.charAt(0)?.toUpperCase() || "?"}
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-wide">
              {fullName || "Your Name"}
            </h1>

            <p className="text-[#9AD8D2] mt-2 text-sm tracking-widest uppercase">
              {professionalTitle || "Professional Title"}
            </p>
          </div>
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
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-7 bg-[#2A7F80]"></div>
              <h2 className="text-lg font-bold uppercase tracking-wider text-[#123C46]">
                Professional Summary
              </h2>
            </div>

            <p className="text-sm leading-7 text-slate-600">
              {professionalSummary}
            </p>
          </section>
        )}

        {/* TWO COLUMN AREA */}
        <div className="grid grid-cols-[1.4fr_1fr] gap-10 mt-10">

          {/* LEFT COLUMN */}
          <div>

            {/* EXPERIENCE */}
            {workExperience.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-7 bg-[#2A7F80]"></div>
                  <h2 className="text-lg font-bold uppercase tracking-wider text-[#123C46]">
                    Experience
                  </h2>
                </div>

                <div className="space-y-7">
                  {workExperience.map((work) => (
                    <div key={work.id} className="border-l-2 border-[#B7DCD8] pl-5">
                      <h3 className="font-bold text-sm">
                        {work.jobTitle}
                      </h3>

                      <p className="text-xs text-[#2A7F80] font-semibold mt-1">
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

            {/* PROJECTS */}
            {projects.length > 0 && (
              <section className="mt-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-7 bg-[#2A7F80]"></div>
                  <h2 className="text-lg font-bold uppercase tracking-wider text-[#123C46]">
                    Projects
                  </h2>
                </div>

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
                        <p className="text-xs text-[#2A7F80] mt-2">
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
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-2 h-7 bg-[#2A7F80]"></div>
                  <h2 className="text-lg font-bold uppercase tracking-wider text-[#123C46]">
                    Skills
                  </h2>
                </div>

                <div className="space-y-3">
                  {skills.map((skill, index) => (
                    <div key={index}>
                      <p className="text-xs font-medium text-slate-700">
                        {skill}
                      </p>
                      <div className="h-1 bg-slate-100 mt-2 rounded-full">
                        <div className="h-1 w-4/5 bg-[#2A7F80] rounded-full"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* EDUCATION */}
            {educations.length > 0 && (
              <section className="mt-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-2 h-7 bg-[#2A7F80]"></div>
                  <h2 className="text-lg font-bold uppercase tracking-wider text-[#123C46]">
                    Education
                  </h2>
                </div>

                <div className="space-y-6">
                  {educations.map((education) => (
                    <div key={education.id}>
                      <h3 className="font-bold text-sm">
                        {education.qualification}
                      </h3>

                      <p className="text-xs text-[#2A7F80] mt-1">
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

            {/* CERTIFICATIONS */}
            {certifications.length > 0 && (
              <section className="mt-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-2 h-7 bg-[#2A7F80]"></div>
                  <h2 className="text-lg font-bold uppercase tracking-wider text-[#123C46]">
                    Certifications
                  </h2>
                </div>

                <div className="space-y-5">
                  {certifications.map((certification) => (
                    <div key={certification.id}>
                      <h3 className="font-bold text-xs">
                        {certification.name}
                      </h3>

                      <p className="text-xs text-[#2A7F80] mt-1">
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
              <section className="mt-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-2 h-7 bg-[#2A7F80]"></div>
                  <h2 className="text-lg font-bold uppercase tracking-wider text-[#123C46]">
                    Languages
                  </h2>
                </div>

                <div className="space-y-3">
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

export default ModernTemplate6;
