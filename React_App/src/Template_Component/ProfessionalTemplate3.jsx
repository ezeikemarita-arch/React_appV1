const ProfessionalTemplate3 = ({ formData }) => {
  return (
    <div className="bg-[#c5c3dc] p-10 min-h-screen shadow-2xl">
      <div className="bg-white w-[800px] min-h-[1100px] mx-auto">
        <div className="grid grid-cols-[1.2fr_0.8fr] min-h-[1100px]">

          {/* Left Column */}
          <div className="p-10 break-words whitespace-normal max-w-full overflow-hidden">
            <div className="mb-10">
              <h1 className="text-4xl font-bold tracking-wide text-gray-900 break-words">
                {formData?.fullName || "YOUR NAME"}
              </h1>

              <p className="text-sm tracking-[4px] text-gray-500 mt-2">
                {formData?.professionalTitle || "YOUR PROFESSIONAL TITLE"}
              </p>
            </div>




            {/* PROFILE */}
            <div className="mb-10">
              <h2 className="text-sm font-bold tracking-[3px] text-gray-900 mb-4 border-b border-[#b7a9c9] pb-2">
                PROFILE
              </h2>

              <p className="text-sm text-gray-600 leading-7 break-words whitespace-pre-wrap">
                {formData?.professionalSummary ||
                "Your professional summary will appear here."}
              </p>
            </div>



            {/* EXPERIENCE */}
            <div className="mb-10">
              <h2 className="text-sm font-bold tracking-[3px] text-gray-900 mb-4 border-b border-[#b7a9c9] pb-2">
                EXPERIENCE
              </h2>

              {formData?.workExperience?.length > 0 ? (
                formData.workExperience.map((job) => (
                  <div key={job.id} className="mb-6 break-words">
                    <h3 className="text-base font-semibold text-gray-800">
                      {job.jobTitle}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {job.company} | {job.startDate} – {job.endDate}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      {job.employmentType} {job.location && `| ${job.location}`}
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

              {/* <div>
                <h3 className="text-base font-semibold text-gray-800">
                  Marketing Assistant
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Creative Hub | 2020 – 2022
                </p>

                <ul className="text-sm text-gray-600 leading-7 mt-3 list-disc pl-5">
                  <li>Supported marketing activities and daily operations.</li>
                  <li>Prepared reports and assisted with team projects.</li>
                  <li>Maintained communication with clients and stakeholders.</li>
                </ul>
              </div> */}
            </div>




            {/* PROJECTS */}
            <div className="mb-8">
              <h2 className="text-sm font-bold tracking-[3px] text-gray-900 mb-4 border-b border-[#b7a9c9] pb-2">
                PROJECTS
              </h2>

              {formData?.projects?.length > 0 ? (
                formData.projects.map((project) => (
                  <div key={project.id} className="mb-5 break-words">
                    <h3 className="text-sm font-semibold text-gray-800">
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
                  Projects will appear here.
                </p>
              )}
            </div>



            {/* AWARDS */}
            <div className="mb-8">
              <h2 className="text-sm font-bold tracking-[3px] text-gray-900 mb-4 border-b border-[#b7a9c9] pb-2">
                AWARDS
              </h2>

              {formData?.awards?.length > 0 ? (
                formData.awards.map((award) => (
                  <div key={award.id} className="mb-4 break-words">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {award.name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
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







          {/* Right Column */}
          <div className="bg-[#f1f1f3] p-8 break-words whitespace-normal max-w-full overflow-hidden">

            {/* CONTACT */}
            <div className="bg-[#252525] text-white p-5 mb-10">
              <h2 className="text-xs font-bold tracking-[3px] mb-4">
                CONTACT
              </h2>

              <div className="space-y-3 text-xs text-gray-300 break-words">
                <p>{formData?.email || "your@email.com"}</p>
                <p>{formData?.phoneNumber || "+234 800 000 0000"}</p>
                <p>{formData?.location || "Your Location"}</p>
                <p>{formData?.linkedIn || "LinkedIn profile"}</p>
                <p>{formData?.portfolio || "Portfolio website"}</p>
              </div>
            </div>



            {/* EDUCATION */}
            <div className="mb-8">
              <h2 className="text-sm font-bold tracking-[3px] text-gray-900 mb-4 border-b border-[#b7a9c9] pb-2">
                EDUCATION
              </h2>

              {formData?.educations?.length > 0 ? (
                formData.educations.map((education) => (
                  <div key={education.id} className="mb-5 break-words">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {education.name}
                    </h3>

                    <p className="text-sm text-gray-600 mt-1">
                      {education.qualification}
                    </p>

                    <p className="text-sm text-gray-600">
                      {education.fieldOfStudy}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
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
            <div className="mb-8">
              <h2 className="text-sm font-bold tracking-[3px] text-gray-900 mb-4 border-b border-[#b7a9c9] pb-2">
                SKILLS
              </h2>

              <ul className="space-y-2 text-sm text-gray-600">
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
            <div className="mb-8">
              <h2 className="text-sm font-bold tracking-[3px] text-gray-900 mb-4 border-b border-[#b7a9c9] pb-2">
                CERTIFICATIONS
              </h2>

              {formData?.certifications?.length > 0 ? (
                formData.certifications.map((cert) => (
                  <div key={cert.id} className="mb-4 break-words">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {cert.name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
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
            <div className="mb-8">
              <h2 className="text-sm font-bold tracking-[3px] text-gray-900 mb-4 border-b border-[#b7a9c9] pb-2">
                LANGUAGES
              </h2>

              <div className="space-y-2 text-sm text-gray-600">
                {formData?.languages?.length > 0 ? (
                  formData.languages.map((language) => (
                    <p key={language.id} className="break-words">
                      <span className="font-semibold">{language.name}</span>
                      {" "}· {language.proficiency}
                    </p>
                  ))
                ) : (
                  <p>Languages will appear here.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTemplate3;