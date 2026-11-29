function ProfessionalTemplate2({ formData }) {
  return (
    <div className="w-[800px] min-h-[1100px] bg-white shadow-2xl mx-auto px-12 py-10 break-words whitespace-normal max-w-full overflow-hidden">
      {/* HEADER */}
      <header>
        <div className="text-center border-b-2 border-slate-800 pb-6">
          <h1 className="text-3xl font-bold tracking-wide text-slate-900">
            {formData?.fullName || "YOUR NAME"}
          </h1>

          <p className="text-sm text-gray-500 mt-2 tracking-widest uppercase">
            {formData?.professionalTitle || "Your Professional Title"}
          </p>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-4 text-xs text-gray-600">
            <span>{formData?.email || "hello@example.com"}</span>
            <span>{formData?.phoneNumber || "+234 800 000 0000"}</span>
            <span>{formData?.location || "Lagos, Nigeria"}</span>
            <span>{formData?.linkedIn || "linkedin.com/in/yourname"}</span>
          </div>
        </div>
      </header>




      {/* PROFESSIONAL SUMMARY */}
      <div className="mt-7">
        <h2 className="text-sm font-bold uppercase tracking-[2px] text-slate-800 mb-3">
          Professional Summary
        </h2>

        <p className="text-sm leading-7 text-gray-600 break-words whitespace-normal">
          {formData?.professionalSummary ||
            "A dedicated professional with a strong foundation in problem-solving, collaboration, and delivering quality results. Skilled at adapting to new challenges, managing responsibilities, and contributing to team success."}
        </p>
      </div>




      {/* WORK EXPERIENCE */}
      <div className="mt-7">
        <h2 className="text-sm font-bold uppercase tracking-[2px] text-slate-800 border-b border-gray-300 pb-2 mb-4">
          Work Experience
        </h2>

        {formData?.workExperience?.length > 0 ? (
          formData.workExperience.map((job) => (
            <div key={job.id} className="mb-5 break-words">
              <div className="flex justify-between items-start gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {job.jobTitle}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {job.company}
                  </p>
                </div>

                <p className="text-xs text-gray-500 text-right shrink-0">
                  {job.startDate} – {job.endDate}
                </p>
              </div>

              <p className="text-xs text-gray-500 mt-1">
                {job.employmentType}
              </p>

              <p className="text-sm text-gray-600 leading-6 mt-3 whitespace-pre-wrap">
                {job.description}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-600">
            Work experience will appear here
          </p>
        )}


        <div className="mt-7">
          <h2 className="text-sm font-bold uppercase tracking-[2px] text-slate-800 border-b border-gray-300 pb-2 mb-4">
            Education
          </h2>

          {formData?.educations?.length > 0 ? (
            formData.educations.map((education) => (
              <div key={education.id} className="mb-4 break-words">
                <div className="flex justify-between items-start gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {education.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {education.qualification}
                    </p>

                    <p className="text-sm text-gray-500">
                      {education.fieldOfStudy}
                    </p>
                  </div>

                  <p className="text-xs text-gray-500 text-right shrink-0">
                    {education.startDate} – {education.graduationDate}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-600">
              Education details will appear here
            </p>
          )}
        </div>
      </div>




      {/* SKILLS */}
      <div className="mt-7">
        <h2 className="text-sm font-bold uppercase tracking-[2px] text-slate-800 border-b border-gray-300 pb-2 mb-4">
          Skills
        </h2>

        <div className="flex flex-wrap gap-2">
          {formData?.skills?.length > 0 ? (
            formData.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded text-xs font-medium break-words"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-sm text-gray-600">
              Skills will appear here
            </p>
          )}  
        </div>
      </div>




      {/* CERTIFICATIONS */}
      <div className="mt-7">
        <h2 className="text-sm font-bold uppercase tracking-[2px] text-slate-800 border-b border-gray-300 pb-2 mb-4">
          Certifications
        </h2>

        <div className="space-y-3">
          {formData?.certifications?.length > 0 ? (
            formData.certifications.map((cert) => (
              <div key={cert.id} className="break-words">
                <h3 className="text-sm font-semibold text-slate-900">
                  {cert.name}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {cert.organisation} · {cert.issueDate}
                </p>

                {cert.credentialUrl && (
                  <p className="text-xs text-blue-600 break-all mt-1">
                    {cert.credentialUrl}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-600">
              Certifications will appear here
            </p>
          )}
        </div>
      </div>



      {/* PROJECTS */}
      <div className="mt-7">
        <h2 className="text-sm font-bold uppercase tracking-[2px] text-slate-800 border-b border-gray-300 pb-2 mb-4">
          Projects
        </h2>

        <div className="space-y-4">
          {formData?.projects?.length > 0 ? (
            formData.projects.map((project) => (
              <div key={project.id} className="break-words">
                <h3 className="text-sm font-semibold text-slate-900">
                  {project.name}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {project.technologies}
                </p>

                <p className="text-sm text-gray-600 leading-6 mt-2 whitespace-pre-wrap">
                  {project.description}
                </p>

                {project.projectUrl && (
                  <p className="text-xs text-blue-600 break-all mt-1">
                    {project.projectUrl}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-600">
              Projects will appear here
            </p>
          )}
        </div>
      </div>



      {/* LANGUAGES */}
      <div className="mt-7">
        <h2 className="text-sm font-bold uppercase tracking-[2px] text-slate-800 border-b border-gray-300 pb-2 mb-4">
          Languages
        </h2>

        <div className="flex flex-wrap gap-3">
          {formData?.languages?.length > 0 ? (
            formData.languages.map((language) => (
              <div key={language.id} className="text-sm text-gray-700">
                <span className="font-semibold">{language.name}</span>
                <span className="text-gray-500">
                  {" "}· {language.proficiency}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-600">
              Languages will appear here
            </p>
          )}
        </div>
      </div>



      {/* AWARDS */}
      <div className="mt-7">
        <h2 className="text-sm font-bold uppercase tracking-[2px] text-slate-800 border-b border-gray-300 pb-2 mb-4">
          Awards
        </h2>

        <div className="space-y-3">
          {formData?.awards?.length > 0 ? (
            formData.awards.map((award) => (
              <div key={award.id} className="break-words">
                <h3 className="text-sm font-semibold text-slate-900">
                  {award.name}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {award.issuingOrganisation} · {award.date}
                </p>

                <p className="text-sm text-gray-600 leading-6 mt-2 whitespace-pre-wrap">
                  {award.description}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-600">
              Awards will appear here
            </p>
          )}
        </div>
      </div>
    </div>
  );  
}

export default ProfessionalTemplate2;