
function ProfessionalTemplate1({ formData }) {
  return (
    <div className="w-[800px] min-h-[1100px] bg-white shadow-2xl mx-auto">
      {/* HEADER */}
      <header>
        <div className="px-10 pt-10 pb-6 border-b border-gray-200">
          <h1 className="text-3xl font-bold text-slate-800">
            {formData?.fullName || "YOUR NAME"}
          </h1>

          <p className="text-sm text-teal-700 font-medium mt-2">
            {formData?.professionalTitle || "Your Professional Title"}
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 text-xs text-gray-500">
            <span>{formData?.email || "hello@example.com"}</span>
            <span>{formData?.phoneNumber || "+234 800 000 0000"}</span>
            <span>{formData?.location || "Lagos, Nigeria"}</span>
            <span>{formData?.linkedIn || "linkedin.com/in/yourname"}</span>
            <span>{formData?.portfolio || "Portfolio URL"}</span>   
          </div>
        </div>
      </header>






      {/* BODY */}
      <div className="grid grid-cols-[260px_1fr] min-h-[950px]">

        {/* Left Sidebar */}
        <aside className="bg-slate-800 text-white px-7 py-8">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[2px] text-teal-400 mb-4">
              Skills
            </h2>

            <div className="space-y-3 text-sm text-gray-300">
              {formData?.skills?.length > 0 ? (
                formData.skills.map((skill, index) => (
                  <p key={index} className="break-words">
                    {skill}
                  </p>
                ))
              ) : (
                <p>Skills will appear here</p>
              )}
            </div>
          </div>



          {/* EDUCATION */}
          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-[2px] text-teal-400 mb-4">
              Education
            </h2>

            <div className="space-y-4 text-sm">
              {formData?.educations?.length > 0 ? (
                formData.educations.map((education) => (
                  <div key={education.id} className="break-words">
                    <p className="font-semibold text-white">
                      {education.name}
                    </p>

                    <p className="text-gray-300 mt-1">
                      {education.qualification}
                    </p>

                    <p className="text-gray-300">
                      {education.fieldOfStudy}
                    </p>

                    <p className="text-gray-400 text-xs">
                      {education.startDate} – {education.graduationDate}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-300">
                  Education details will appear here
                </p>
              )}
            </div>
          </div>


          {/* CERTIFICATION */}
          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-[2px] text-teal-400 mb-4">
              Certifications
            </h2>

            <div className="space-y-4 text-sm">
              {formData?.certifications?.length > 0 ? (
                formData.certifications.map((certification) => (
                  <div key={certification.id} className="break-words">
                    <p className="font-semibold text-white">
                      {certification.name}
                    </p>

                    <p className="text-gray-400 text-xs mt-1">
                      {certification.organisation} · {certification.issueDate}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-300">
                  Certifications will appear here
                </p>
              )}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-[2px] text-teal-400 mb-4">
              Languages
            </h2>

            {formData?.languages?.length > 0 ? (
              formData.languages.map((language) => (
                <div key={language.id} className="py-2 break-words">
                  <p className="text-sm font-medium text-white">
                    {language.name}
                  </p>

                  <p className="text-xs text-gray-400">
                    {language.proficiency}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-300">
                Languages will appear here
              </p>
            )}

          </div>
        </aside>




        {/* Main Content */}
        <main className="px-8 py-8">
          <div>
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wide mb-4">
              Professional Summary
            </h2>

            <p className="text-sm leading-7 text-gray-600 break-words whitespace-normal">
              {formData?.professionalSummary ||
                "A results-driven professional with experience in delivering high-quality solutions, collaborating with teams, and managing projects efficiently. Committed to continuous improvement, innovation, and achieving organizational goals."}
            </p>
          </div>



          {/* Work Experience */}
          <div className="mt-8">
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wide mb-5">
              Work Experience
            </h2>

            {formData?.workExperience?.length > 0 ? (
              formData.workExperience.map((job) => (
                <div key={job.id} className="mb-6 break-words">
                  <div className="flex justify-between items-start gap-3">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-800">
                        {job.jobTitle}
                      </h3>

                      <p className="text-sm text-teal-700 font-medium">
                        {job.company}
                      </p>
                    </div>

                    <p className="text-xs text-gray-500 text-right whitespace-normal shrink-0">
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
          </div>



          {/* PROJECTS */}
          <div className="mt-8">
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wide mb-5">
              Projects
            </h2>

            {formData?.projects?.length > 0 ? (
              formData.projects.map((project) => (
                <div key={project.id} className="mb-5 break-words">
                  <h3 className="font-semibold text-slate-800">
                    {project.name}
                  </h3>

                  {project.technologies && (
                    <p className="text-sm text-teal-700 font-medium mt-1">
                      {project.technologies}
                    </p>
                  )}

                  <p className="text-sm text-gray-600 leading-6 mt-2 whitespace-pre-wrap">
                    {project.description}
                  </p>

                  {project.projectUrl && (
                    <p className="text-xs text-gray-500 mt-2 break-all">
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
        </main>

      </div>
    </div>  
  );
}

export default ProfessionalTemplate1;