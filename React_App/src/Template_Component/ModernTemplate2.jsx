function ModernTemplate2({ formData }) {
  return (
    <div className="bg-white text-gray-900 w-[794px] min-h-[1123px] shadow-2xl grid grid-cols-[200px_1fr]">

      {/* LEFT SIDEBAR */}
      <aside className="bg-[#172B3A] text-white px-6 py-8 max-w-full overflow-hidden break-words">

        {/* PROFILE IMAGE */}
        <div className="w-28 h-28 border-4 border bg-slate-200 mb-6">
        </div> 


        {/* CONTACT */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[2px] mb-4">
            Contact
          </h2>

          <div className="space-y-3 text-xs text-gray-300">
            <p>{formData?.email || "your@email.com"}</p>
            <p>{formData?.phoneNumber || "+234 800 000 0000"}</p>
            <p>{formData?.location || "Your Location"}</p>
            <p>{formData?.linkedIn || "LinkedIn profile"}</p>
            <p>{formData?.portfolio || "Portfolio website"}</p>
          </div>
        </section>



        {/* EDUCATION */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[2px] mb-4">
            Education
          </h2>

          <div className="space-y-4 text-xs text-gray-300 break-words">
            {formData?.educations?.length > 0 ? (
              formData.educations.map((education) => (
                <div key={education.id}>
                  <h3 className="font-semibold text-white">
                    {education.name}
                  </h3>

                  <p>{education.qualification}</p>

                  <p>{education.fieldOfStudy}</p>

                  <p className="text-gray-400">
                    {education.startDate} – {education.graduationDate}
                  </p>
                </div>
              ))
            ) : (
              <p>Your education details will appear here.</p>
            )}
          </div>
        </section>


       



        {/* SKILLS */}
        <section>
          <h2 className="text-sm font-bold uppercase tracking-[2px] mb-4">
            Skills
          </h2>

          <ul className="space-y-3 text-xs text-gray-300">
            {formData?.skills?.length > 0 ? (
              formData.skills.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))
            ) : (
              <li>Your skills will appear here.</li>
            )}
          </ul>
        </section>        
      </aside>  



      {/* RIGHT CONTENT */}
      <main className="px-8 py-10 max-w-full overflow-hidden">
        {/* HEADER */}
        <header className="mb-10">
          <h1 className="text-5xl font-light tracking-tight leading-tight">
            {formData?.fullName || "Your Name"}
          </h1>

          {formData?.professionalTitle || "Professional Title"}

          <div className="w-16 h-[2px] bg-[#172B3A] mt-6"></div>
        </header>





        {/* PROFESSIONAL SUMMARY */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#172B3A] mb-4">
            Professional Summary
          </h2>


          <p className="text-xs leading-6 text-gray-600 break-words">
            {formData?.professionalSummary ||
            "Your professional summary will appear here, describing your background, strengths, experience, and career goals."}
          </p>
        </section>






        {/* WORK EXPERIENCE */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#172B3A] mb-5">
            Work Experience
          </h2>

          {formData?.workExperience?.length > 0 ? (
            formData.workExperience.map((experience) => (
              <div key={experience.id} className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900">
                  {experience.jobTitle}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {experience.company} | {experience.employmentType}
                </p>

                <p className="text-xs text-gray-500">
                  {experience.startDate} – {experience.endDate}
                </p>

                <p className="text-xs text-gray-600 leading-5 mt-3 whitespace-pre-line break-words">
                  {experience.description}
                </p>
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-500">
              Your work experience will appear here.
            </p>
          )}
        </section>





        {/* PROJECTS */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#172B3A] mb-5">
            Projects
          </h2>

          {formData?.projects?.length > 0 ? (
            formData.projects.map((project) => (
              <div key={project.id} className="mb-5">
                <h3 className="text-sm font-semibold text-gray-900">
                  {project.name}
                </h3>

                <p className="text-xs text-gray-600 leading-5 mt-2 break-words">
                  {project.description}
                </p>

                <p className="text-xs text-gray-600 mt-2 break-words">
                  <strong>Technologies:</strong> {project.technologies}
                </p>

                {project.projectUrl && (
                  <p className="text-xs text-gray-500 mt-1">
                    {project.projectUrl}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-500">
              Your projects will appear here.
            </p>
          )}
        </section>






        {/* CERTIFICATIONS */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#172B3A] mb-5">
            Certifications
          </h2>

          {formData?.certifications?.length > 0 ? (
            formData.certifications.map((certification) => (
              <div key={certification.id} className="mb-4">
                <h3 className="text-sm font-semibold text-gray-900">
                  {certification.name}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {certification.organisation} · {certification.issueDate}
                </p>

                {certification.credentialUrl && (
                  <p className="text-xs text-gray-500 mt-1 break-words">
                    {certification.credentialUrl}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-500">
              Your certifications will appear here.
            </p>
          )}
        </section>





        {/* LANGUAGES */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#172B3A] mb-4">
            Languages
          </h2>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-600">
            {formData?.languages?.length > 0 ? (
              formData.languages.map((language) => (
                <p key={language.id}>
                  {language.name} – {language.proficiency}
                </p>
              ))
            ) : (
              <p>Your languages will appear here.</p>
            )}
          </div>
        </section>






        {/* AWARDS */}
        <section>
          <h2 className="text-sm font-bold uppercase tracking-[2px] text-[#172B3A] mb-4">
            Awards
          </h2>


          {formData?.awards?.length > 0 ? (
            formData.awards.map((award) => (
              <div key={award.id} className="mb-4">
                <h3 className="text-sm font-semibold text-gray-900">
                  {award.name}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {award.issuingOrganisation} · {award.date}
                </p>

                <p className="text-xs text-gray-600 mt-2 break-words">
                  {award.description}
                </p>
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-500">
              Your awards and achievements will appear here.
            </p>
          )}
        </section>
      </main>

    </div>
  );
}

export default ModernTemplate2;