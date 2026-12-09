
function ModernTemplate4({ formData }) {
  return (
    <div className="bg-white text-slate-800 w-[794px] min-h-[1123px] shadow-xl border border-gray-200 mx-auto">

      {/* HEADER */}
      <header className="px-14 pt-14 pb-10 border-b-4 border-[#C5A46D]">

        <p className="text-xs uppercase tracking-[5px] text-[#A58A5A] font-semibold mb-4">
          Professional Curriculum Vitae
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-[#101B35]">
          {formData?.fullName || "Your Full Name"}
        </h1>

        <p className="text-lg text-[#A58A5A] mt-3 font-medium">
          {formData?.professionalTitle || "Professional Title"}
        </p>

        <div className="flex flex-wrap gap-x-6 gap-y-3 mt-7 text-xs text-gray-500">
          {formData?.email && <span>{formData.email}</span>}
          {formData?.phoneNumber && <span>{formData.phoneNumber}</span>}
          {formData?.location && <span>{formData.location}</span>}
          {formData?.linkedIn && <span>{formData.linkedIn}</span>}
          {formData?.portfolio && <span>{formData.portfolio}</span>}
        </div>

      </header>

      {/* BODY */}
      <main className="px-14 py-10">

        {/* PROFESSIONAL SUMMARY */}
        <section className="mb-9">
          <h2 className="text-sm font-bold tracking-[3px] text-[#101B35] uppercase mb-4">
            Professional Summary
          </h2>

          <div className="w-14 h-[2px] bg-[#C5A46D] mb-5" />

          <p className="text-sm text-gray-600 leading-7">
            {formData?.professionalSummary || "Your professional summary will appear here."}
          </p>
        </section>

        {/* WORK EXPERIENCE */}
        <section className="mb-9">
          <h2 className="text-sm font-bold tracking-[3px] text-[#101B35] uppercase mb-4">
            Work Experience
          </h2>

          <div className="w-14 h-[2px] bg-[#C5A46D] mb-5" />

          {formData?.workExperience?.length > 0 ? (
            formData.workExperience.map((experience) => (
              <div key={experience.id} className="mb-7">

                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-bold text-base text-[#101B35]">
                      {experience.jobTitle}
                    </h3>

                    <p className="text-sm text-[#A58A5A] font-semibold mt-1">
                      {experience.company}
                    </p>
                  </div>

                  <p className="text-xs text-gray-500 text-right shrink-0">
                    {experience.startDate} – {experience.endDate}
                  </p>
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  {[experience.employmentType, experience.location]
                    .filter(Boolean)
                    .join(" | ")}
                </p>

                <p className="text-sm text-gray-600 leading-7 mt-3 whitespace-pre-line">
                  {experience.description}
                </p>

              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              Your work experience will appear here.
            </p>
          )}
        </section>

        {/* EDUCATION */}
        <section className="mb-9">
          <h2 className="text-sm font-bold tracking-[3px] text-[#101B35] uppercase mb-4">
            Education
          </h2>

          <div className="w-14 h-[2px] bg-[#C5A46D] mb-5" />

          {formData?.educations?.length > 0 ? (
            formData.educations.map((education) => (
              <div key={education.id} className="mb-5">

                <h3 className="font-bold text-sm text-[#101B35]">
                  {education.qualification}
                </h3>

                <p className="text-sm text-gray-600 mt-1">
                  {education.name}
                </p>

                <p className="text-sm text-gray-600">
                  {education.fieldOfStudy}
                </p>

                <p className="text-xs text-gray-500 mt-2">
                  {education.startDate} – {education.graduationDate}
                </p>

              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              Your education details will appear here.
            </p>
          )}
        </section>

        {/* SKILLS */}
        <section className="mb-9">
          <h2 className="text-sm font-bold tracking-[3px] text-[#101B35] uppercase mb-4">
            Core Skills
          </h2>

          <div className="w-14 h-[2px] bg-[#C5A46D] mb-5" />

          {formData?.skills?.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {formData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-[#F3F1EC] text-[#101B35] px-4 py-2 text-xs rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              Your skills will appear here.
            </p>
          )}
        </section>

        {/* CERTIFICATIONS */}
        <section className="mb-9">
          <h2 className="text-sm font-bold tracking-[3px] text-[#101B35] uppercase mb-4">
            Certifications
          </h2>

          <div className="w-14 h-[2px] bg-[#C5A46D] mb-5" />

          {formData?.certifications?.length > 0 ? (
            formData.certifications.map((certification) => (
              <div key={certification.id} className="mb-4">

                <h3 className="font-semibold text-sm text-[#101B35]">
                  {certification.name}
                </h3>

                <p className="text-sm text-gray-600 mt-1">
                  {certification.organisation}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {certification.issueDate}
                </p>

                {certification.credentialUrl && (
                  <p className="text-xs text-[#A58A5A] mt-1 break-all">
                    {certification.credentialUrl}
                  </p>
                )}

              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              Your certifications will appear here.
            </p>
          )}
        </section>

        {/* PROJECTS */}
        <section className="mb-9">
          <h2 className="text-sm font-bold tracking-[3px] text-[#101B35] uppercase mb-4">
            Projects
          </h2>

          <div className="w-14 h-[2px] bg-[#C5A46D] mb-5" />

          {formData?.projects?.length > 0 ? (
            formData.projects.map((project) => (
              <div key={project.id} className="mb-5">

                <h3 className="font-semibold text-sm text-[#101B35]">
                  {project.name}
                </h3>

                <p className="text-sm text-gray-600 mt-2 leading-6">
                  {project.description}
                </p>

                {project.technologies && (
                  <p className="text-xs text-gray-500 mt-2">
                    Technologies: {project.technologies}
                  </p>
                )}

                {project.projectUrl && (
                  <p className="text-xs text-[#A58A5A] mt-2 break-all">
                    {project.projectUrl}
                  </p>
                )}

              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              Your projects will appear here.
            </p>
          )}
        </section>

        {/* LANGUAGES */}
        <section className="mb-5">
          <h2 className="text-sm font-bold tracking-[3px] text-[#101B35] uppercase mb-4">
            Languages
          </h2>

          <div className="w-14 h-[2px] bg-[#C5A46D] mb-5" />

          {formData?.languages?.length > 0 ? (
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {formData.languages.map((language) => (
                <div key={language.id}>
                  <p className="text-sm font-semibold text-[#101B35]">
                    {language.name}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {language.proficiency}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              Your languages will appear here.
            </p>
          )}
        </section>

      </main>
    </div>
  );
}

export default ModernTemplate4;
