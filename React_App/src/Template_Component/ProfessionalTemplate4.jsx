
function ProfessionalTemplate4({ formData = {} }) {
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
    <div className="w-[794px] min-h-[1123px] bg-white text-gray-800 shadow-xl px-14 py-12">

      {/* HEADER */}
      <header className="border-b-4 border-[#263D59] pb-7">
        <h1 className="text-3xl font-bold uppercase tracking-wide text-[#263D59]">
          {fullName || "Your Name"}
        </h1>

        <p className="text-base font-semibold text-gray-600 mt-2">
          {professionalTitle || "Professional Title"}
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-xs text-gray-600">
          {email && <span>{email}</span>}
          {phoneNumber && <span>{phoneNumber}</span>}
          {location && <span>{location}</span>}
          {linkedIn && <span>{linkedIn}</span>}
          {portfolio && <span>{portfolio}</span>}
        </div>
      </header>

      {/* PROFESSIONAL SUMMARY */}
      {professionalSummary && (
        <section className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#263D59] border-b border-gray-300 pb-2">
            Professional Summary
          </h2>

          <p className="text-sm leading-7 text-gray-600 mt-4">
            {professionalSummary}
          </p>
        </section>
      )}

      {/* WORK EXPERIENCE */}
      {workExperience.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#263D59] border-b border-gray-300 pb-2">
            Professional Experience
          </h2>

          <div className="mt-5 space-y-7">
            {workExperience.map((work) => (
              <div key={work.id}>
                <div className="flex justify-between gap-4">
                  <h3 className="font-bold text-sm">
                    {work.jobTitle}
                  </h3>

                  <p className="text-xs text-gray-500 whitespace-nowrap">
                    {work.startDate}
                    {work.endDate && ` - ${work.endDate}`}
                  </p>
                </div>

                <p className="text-xs font-semibold text-[#536B85] mt-1">
                  {work.company}
                  {work.employmentType && ` | ${work.employmentType}`}
                </p>

                {work.location && (
                  <p className="text-xs text-gray-500 mt-1">
                    {work.location}
                  </p>
                )}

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
        <section className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#263D59] border-b border-gray-300 pb-2">
            Education
          </h2>

          <div className="mt-5 space-y-5">
            {educations.map((education) => (
              <div key={education.id}>
                <h3 className="font-bold text-sm">
                  {education.qualification}
                </h3>

                <p className="text-xs font-semibold text-[#536B85] mt-1">
                  {education.name}
                </p>

                <p className="text-xs text-gray-600 mt-1">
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

      {/* SKILLS */}
      {skills.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#263D59] border-b border-gray-300 pb-2">
            Core Competencies
          </h2>

          <div className="grid grid-cols-3 gap-x-6 gap-y-3 mt-5">
            {skills.map((skill, index) => (
              <p key={index} className="text-xs text-gray-600">
                • {skill}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* PROJECTS */}
      {projects.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#263D59] border-b border-gray-300 pb-2">
            Projects
          </h2>

          <div className="mt-5 space-y-5">
            {projects.map((project) => (
              <div key={project.id}>
                <h3 className="font-bold text-sm">
                  {project.name}
                </h3>

                <p className="text-xs leading-6 text-gray-600 mt-2 whitespace-pre-line">
                  {project.description}
                </p>

                {project.technologies && (
                  <p className="text-xs text-[#536B85] mt-2">
                    Technologies: {project.technologies}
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
        <section className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#263D59] border-b border-gray-300 pb-2">
            Certifications
          </h2>

          <div className="mt-5 space-y-4">
            {certifications.map((certification) => (
              <div key={certification.id}>
                <h3 className="font-bold text-sm">
                  {certification.name}
                </h3>

                <p className="text-xs text-[#536B85] mt-1">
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

      {/* LANGUAGES */}
      {languages.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#263D59] border-b border-gray-300 pb-2">
            Languages
          </h2>

          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-5">
            {languages.map((language) => (
              <p key={language.id} className="text-xs text-gray-600">
                <span className="font-semibold">{language.name}</span>
                {language.proficiency && ` — ${language.proficiency}`}
              </p>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}

export default ProfessionalTemplate4;
