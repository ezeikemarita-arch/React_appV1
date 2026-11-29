function ModernTemplate3({ formData }) {
  return (
    <div className="bg-white text-gray-900 w-[794px] min-h-[1123px] shadow-2xlgit">

      {/* HEADER */}
      <header>
        <div className="bg-[#E8EFEA] px-12 py-10">
          <h1 className="text-4xl font-semibold tracking-tight text-[#334B3D]">
            {formData?.fullName || "Your Name"}
          </h1>

          <p className="text-sm uppercase tracking-[3px] text-[#64776B] mt-3">
            {formData?.professionalTitle || "Professional Title"}
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-600 mt-6">
            <p>{formData?.email || "Email Address"}</p>
            <p>{formData?.phoneNumber || "Phone Number"}</p>
            <p>{formData?.location || "Location"}</p>
          </div>
        </div>
      </header>




      {/* CV BODY */}
      <main>
        <div className="grid grid-cols-[260px_1fr] gap-10 px-12 py-10">

          {/* LEFT COLUMN */}
          <aside className="bg-[#F1F4F1] px-6 py-8 break-words whitespace-normal max-w-full overflow-hidden">
            {/* SKILLS */}
            <section className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#334B3D] mb-5">
                Skills
              </h2>

              <ul className="space-y-3 text-xs text-gray-600">
                {formData?.skills?.length > 0 ? (
                  formData.skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))
                ) : (
                  <li>Skills will appear here</li>
                )}
              </ul>
            </section>


            {/* EDUCATION */}
            <section className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#334B3D] mb-5">
                Education
              </h2>

              {formData?.educations?.length > 0 ? (
                formData.educations.map((education) => (
                  <div key={education.id} className="break-words">
                    <p className="font-semibold text-gray-800">
                      {education.name}
                    </p>
                    <p>{education.qualification}</p>
                    <p>{education.fieldOfStudy}</p>
                    <p className="text-gray-500">
                      {education.startDate} – {education.graduationDate}
                    </p>
                  </div>
                ))
              ) : (
                <p>Education details will appear here</p>
              )}
            </section>


            {/* CERTIFICATIONS */}
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#334B3D] mb-5">
                Certifications
              </h2>

              {formData?.certifications?.length > 0 ? (
                formData.certifications.map((certification) => (
                  <div key={certification.id} className="break-words">
                    <p className="font-semibold text-gray-800">
                      {certification.name}
                    </p>
                    <p>{certification.organisation}</p>
                    <p className="text-gray-500">
                      {certification.issueDate}
                    </p>
                    <p className="text-gray-500">
                      {certification.Year}
                    </p>
                  </div>
                ))
              ) : (
                <p>Certifications will appear here</p>
              )}
            </section>
          </aside>






          {/* RIGHT COLUMN */}
          <div className="break-words whitespace-normal max-w-full overflow-hidden">

            {/* PROFESSIONAL SUMMARY */}
            <section className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#334B3D] mb-4">
                Professional Summary
              </h2>

              <p className="text-xs text-gray-600 leading-6">
                {formData?.professionalSummary ||
                "Your professional summary will appear here, highlighting your background, strengths, experience, and career goals."}
              </p>
            </section>




            {/* WORK EXPERIENCE */}
            <section className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#334B3D] mb-5">
                Work Experience
              </h2>

              {formData?.workExperience?.length > 0 ? (
                formData.workExperience.map((job) => (
                  <div key={job.id} className="mb-6 break-words">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {job.jobTitle}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {job.company} 
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                     {job.employmentType} 
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                     {job.startDate} – {job.endDate}
                    </p>

                    <p className="text-xs text-gray-600 leading-5 mt-3 whitespace-pre-wrap">
                      {job.description}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-600">
                  Work experience will appear here
                </p>
              )}
            </section>



            {/* PROJECTS */}
            <section className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#334B3D] mb-5">
                Projects
              </h2>

              {formData?.projects?.length > 0 ? (
                formData.projects.map((project) => (
                  <div key={project.id} className="mb-5 break-words">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {project.name}
                    </h3>

                    <p className="text-xs text-gray-600 leading-5 mt-2 whitespace-pre-wrap">
                      {project.description}
                    </p>

                    {project.technologies && (
                      <p className="text-xs text-gray-500 mt-2">
                        <strong>Technologies:</strong> {project.technologies}
                      </p>
                    )}

                    {project.projectUrl && (
                      <p className="text-xs text-gray-500 mt-1 break-all">
                        {project.projectUrl}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-600">
                  Projects will appear here
                </p>
              )}
            </section>



            {/* LANGUAGES */}
            <section className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#334B3D] mb-4">
                Languages
              </h2>

              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-600">
                {formData?.languages?.length > 0 ? (
                  formData.languages.map((language) => (
                    <p key={language.id} className="break-words">
                      {language.name} ({language.proficiency})
                    </p>
                  ))
                ) : (
                  <p>Languages will appear here</p>
                )}
              </div>
            </section>


            {/* AWARDS */}
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#334B3D] mb-4">
                Awards
              </h2>

              {formData?.awards?.length > 0 ? (
                formData.awards.map((award) => (
                  <div key={award.id} className="mb-4 break-words">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {award.name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {award.issuingOrganisation} · {award.date}
                    </p>

                    {award.description && (
                      <p className="text-xs text-gray-600 leading-5 mt-2 whitespace-pre-wrap">
                        {award.description}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-600">
                  Awards will appear here
                </p>
              )}
            </section>
          </div>

        </div>
      </main>

    </div>
  );
}

export default ModernTemplate3;