
const GraduateTemplate1 = ({ formData }) => {
  return (
    <div className="w-[800px] min-h-[1100px] bg-white shadow-2xl mx-auto">
      {/* HEADER */}
      <div className="bg-[#172554] px-10 py-10 text-white">
        <h1 className="text-4xl font-bold tracking-wide break-words">
          {formData?.fullName || "YOUR NAME"}
        </h1>

        <p className="text-lg text-blue-200 mt-2">
          {formData?.professionalTitle || "Recent Graduate"}
        </p>

        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm text-blue-100">
          <span>{formData?.email || "your@email.com"}</span>
          <span>{formData?.phoneNumber || "+234 800 000 0000"}</span>
          <span>{formData?.location || "Your Location"}</span>
          {formData?.linkedIn && <span>{formData.linkedIn}</span>}
          {formData?.portfolio && <span>{formData.portfolio}</span>}
        </div>
      </div>



      {/*  */}
      <div className="grid grid-cols-[1.5fr_1fr] min-h-[950px]">

        {/* Main Column */}
        <div className="px-10 py-8 break-words whitespace-normal max-w-full overflow-hidden">

          {/* SUMMARY */}
          <div className="mb-9">
            <h2 className="text-lg font-bold text-[#172554] mb-3">
              PROFESSIONAL SUMMARY
            </h2>

            <div className="w-12 h-1 bg-blue-500 mb-4"></div>

            <p className="text-sm text-gray-600 leading-7 break-words whitespace-pre-wrap">
              {formData?.professionalSummary ||
              "Your professional summary will appear here."}
            </p>
          </div>




          {/* PROJECTS */}
          <div className="mb-9">
            <h2 className="text-lg font-bold text-[#172554] mb-3">
              PROJECTS
            </h2>

            <div className="w-12 h-1 bg-blue-500 mb-5"></div>

            {formData?.projects?.length > 0 ? (
              formData.projects.map((project) => (
                <div key={project.id} className="mb-6 break-words">
                  <h3 className="text-base font-semibold text-gray-800">
                    {project.name}
                  </h3>

                  <p className="text-sm text-gray-600 mt-1">
                    {project.technologies}
                  </p>

                  <p className="text-sm text-gray-600 leading-7 mt-2 whitespace-pre-wrap">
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
                Projects will appear here.
              </p>
            )}
          </div>




          {/* WORK EXPERIENCE */}
          <div className="mb-9">
            <h2 className="text-lg font-bold text-[#172554] mb-3">
              WORK EXPERIENCE
            </h2>

            <div className="w-12 h-1 bg-blue-500 mb-5"></div>

            {formData?.workExperience?.length > 0 ? (
              formData.workExperience.map((job) => (
                <div key={job.id} className="mb-6 break-words">
                  <h3 className="text-base font-semibold text-gray-800">
                    {job.jobTitle}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {job.company} | {job.startDate} – {job.endDate}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {job.employmentType}
                    {job.location && ` | ${job.location}`}
                  </p>

                  <p className="text-sm text-gray-600 leading-7 mt-3 whitespace-pre-wrap">
                    {job.description}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-600">
                Work experience will appear here.
              </p>
            )}
          </div>
        </div>







        {/* Sidebar */}
        <div className="bg-slate-50 px-7 py-8 break-words whitespace-normal max-w-full overflow-hidden">
          
          {/* EDUCATION */}
          <div className="mb-9">
            <h2 className="text-lg font-bold text-[#172554] mb-3">
              EDUCATION
            </h2>

            <div className="w-10 h-1 bg-blue-500 mb-5"></div>

            {formData?.educations?.length > 0 ? (
              formData.educations.map((education) => (
                <div key={education.id} className="mb-6 break-words">
                  <h3 className="text-sm font-bold text-gray-800">
                    {education.name}
                  </h3>

                  <p className="text-sm text-gray-600 mt-2">
                    {education.qualification}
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
              <p className="text-sm text-gray-600">
                Education details will appear here.
              </p>
            )}
          </div>




          {/* SKILLS */}
          <div className="mb-9">
            <h2 className="text-lg font-bold text-[#172554] mb-3">
              SKILLS
            </h2>

            <div className="w-10 h-1 bg-blue-500 mb-5"></div>

            <ul className="space-y-3 text-sm text-gray-600">
              {formData?.skills?.length > 0 ? (
                formData.skills.map((skill, index) => (
                  <li key={index} className="break-words">
                    {skill}
                  </li>
                ))
              ) : (
                <li>Skills will appear here.</li>
              )}
            </ul>
          </div>



          {/* CERTIFICATIONS */}
          <div className="mb-9">
            <h2 className="text-lg font-bold text-[#172554] mb-3">
              CERTIFICATIONS
            </h2>

            <div className="w-10 h-1 bg-blue-500 mb-5"></div>

            {formData?.certifications?.length > 0 ? (
              formData.certifications.map((cert) => (
                <div key={cert.id} className="mb-5 break-words">
                  <h3 className="text-sm font-semibold text-gray-800">
                    {cert.name}
                  </h3>

                  <p className="text-xs text-gray-500 mt-2">
                    {cert.organisation} | {cert.issueDate}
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
                Certifications will appear here.
              </p>
            )}
          </div>




          {/* LANGUAGES */}
          <div className="mb-9">
            <h2 className="text-lg font-bold text-[#172554] mb-3">
              LANGUAGES
            </h2>

            <div className="w-10 h-1 bg-blue-500 mb-5"></div>

            <ul className="space-y-3 text-sm text-gray-600">
              {formData?.languages?.length > 0 ? (
                formData.languages.map((language) => (
                  <li key={language.id} className="break-words">
                    <span className="font-semibold">{language.name}</span>
                    {" "}· {language.proficiency}
                  </li>
                ))
              ) : (
                <li>Languages will appear here.</li>
              )}
            </ul>
          </div>





          {/* AWARDS */}
          <div className="mb-9">
            <h2 className="text-lg font-bold text-[#172554] mb-3">
              AWARDS
            </h2>

            <div className="w-10 h-1 bg-blue-500 mb-5"></div>

            {formData?.awards?.length > 0 ? (
              formData.awards.map((award) => (
                <div key={award.id} className="mb-5 break-words">
                  <h3 className="text-sm font-semibold text-gray-800">
                    {award.name}
                  </h3>

                  <p className="text-xs text-gray-500 mt-2">
                    {award.issuingOrganisation} | {award.date}
                  </p>

                  <p className="text-sm text-gray-600 leading-6 mt-2 whitespace-pre-wrap">
                    {award.description}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-600">
                Awards will appear here.
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default GraduateTemplate1;