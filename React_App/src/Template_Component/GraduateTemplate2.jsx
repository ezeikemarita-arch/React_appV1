

const GraduateTemplate2 = ({ formData }) => {
  return (
    <div className="w-[800px] min-h-[1100px] bg-white shadow-2xl text-[#252525] p-12 font-sans">

      {/* HEADER */}
      <header className="bg-[#292D32] text-white p-8">
        <p className="text-xs tracking-[4px] text-[#A8C5C2] mb-3">
          CURRICULUM VITAE
        </p>

        <h1 className="text-4xl font-bold tracking-wide">
          {formData?.fullName || "YOUR NAME"}
        </h1>

        <p className="text-sm tracking-[2px] text-gray-300 mt-2">
          {formData?.professionalTitle || "RECENT GRADUATE"}
        </p>
      </header>




      {/* CONTACT */}
      <div className="flex flex-wrap gap-x-7 gap-y-2 py-5 border-b border-gray-300 text-xs text-gray-600">
        <span>{formData?.email || "Email address"}</span>
        <span>{formData?.phoneNumber || "Phone number"}</span>
        <span>{formData?.location || "Location"}</span>
        <span>{formData?.linkedIn || "LinkedIn"}</span>
        <span>{formData?.portfolio || "Portfolio"}folio.com</span>
      </div>





      {/* BODY */}
      <div className="grid grid-cols-[0.9fr_1.1fr] gap-9 mt-8">

        {/* LEFT COLUMN */}
        <div className="border-r border-[#A8C5C2] pr-7 break-words whitespace-normal max-w-full overflow-hidden">

          {/* SUMMARY */}
          <section className="mb-9">
            <h2 className="text-sm font-bold tracking-[2px] mb-3">
              PROFILE
            </h2>
            <div className="w-10 h-[3px] bg-[#6D9691] mb-4"></div>

            <p className="text-xs leading-6 text-gray-600 break-words whitespace-pre-wrap">
              {formData?.professionalSummary || "Your professional summary will appear here."}
            </p>
          </section>




          {/* EDUCATION */}
          <section className="mb-9">
            <h2 className="text-sm font-bold tracking-[2px] mb-3">
              EDUCATION
            </h2>

            <div className="w-10 h-[3px] bg-[#6D9691] mb-4"></div>

            {formData?.educations?.map((education) => (
              <div key={education.id} className="mb-4 break-words">
                <h3 className="text-sm font-bold">
                  {education.qualification}
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  {education.name}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {education.startDate} – {education.graduationDate}
                </p>
                <p className="text-xs text-gray-600 mt-2 leading-5">
                  {education.fieldOfStudy}
                </p>
              </div>
            ))}
          </section>




          {/* SKILLS */}
          <section className="mb-9">
            <h2 className="text-sm font-bold tracking-[2px] mb-3">
              SKILLS
            </h2>
            <div className="w-10 h-[3px] bg-[#6D9691] mb-4"></div>

            <ul className="text-xs text-gray-600 space-y-3">
              {formData?.skills?.map((skill, index) => (
                <li key={index} className="break-words">
                  • {skill}
                </li>
              ))}
            </ul>
          </section>




          {/* CERTIFICATIONS */}
          <section>
            <h2 className="text-sm font-bold tracking-[2px] mb-3">
              CERTIFICATIONS
            </h2>
            <div className="w-10 h-[3px] bg-[#6D9691] mb-4"></div>

            {formData?.certifications?.map((certification) => (
              <div key={certification.id} className="mb-4 break-words">
                <h3 className="text-xs font-semibold">
                  {certification.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {certification.organisation}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {certification.issueDate}
                </p>
              </div>
            ))}
          </section>
        </div>







        {/* RIGHT COLUMN */}
        <div className="break-words whitespace-normal max-w-full overflow-hidden">

          {/* EXPERIENCE */}
          <section className="mb-9">
            <h2 className="text-sm font-bold tracking-[2px] mb-3">
              WORK EXPERIENCE
            </h2>
            <div className="w-10 h-[3px] bg-[#6D9691] mb-4"></div>

            {formData?.workExperience?.map((experience) => (
              <div key={experience.id} className="mb-5 break-words">
                <h3 className="text-sm font-bold">
                  {experience.jobTitle}
                </h3>

                <p className="text-xs text-[#6D9691] mt-1">
                  {experience.company}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {experience.startDate} – {experience.endDate}
                </p>

                <p className="text-xs text-gray-600 mt-1">
                  {experience.employmentType}
                </p>

                <p className="text-xs text-gray-600 leading-6 mt-3 whitespace-pre-wrap">
                  {experience.description}
                </p>
              </div>
            ))}

            {/* <ul className="text-xs text-gray-600 leading-6 mt-3">
              <li>• Assisted with developing and testing software features.</li>
              <li>• Collaborated with team members on development tasks.</li>
              <li>• Helped identify and resolve application issues.</li>
            </ul> */}
          </section>




          {/* PROJECTS */}
          <section className="mb-9">
            <h2 className="text-sm font-bold tracking-[2px] mb-3">
              PROJECTS
            </h2>
            <div className="w-10 h-[3px] bg-[#6D9691] mb-4"></div>

            {formData?.projects?.map((project) => (
              <div key={project.id} className="mb-6 break-words">
                <h3 className="text-sm font-bold">
                  {project.name}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {project.technologies}
                </p>

                <p className="text-xs text-gray-600 leading-6 mt-3 whitespace-pre-wrap">
                  {project.description}
                </p>

                {project.projectUrl && (
                  <p className="text-xs text-gray-500 mt-2 break-all">
                    {project.projectUrl}
                  </p>
                )}
              </div>
            ))}
          </section>




          {/* LANGUAGES */}
          <section className="mb-9">
            <h2 className="text-sm font-bold tracking-[2px] mb-3">
              LANGUAGES
            </h2>
            <div className="w-10 h-[3px] bg-[#6D9691] mb-4"></div>

            {formData?.languages?.map((language) => (
              <div key={language.id} className="mb-3">
                <p className="text-xs font-semibold text-gray-700">
                  {language.name}
                </p>
                <p className="text-xs text-gray-500">
                  {language.proficiency}
                </p>
              </div>
            ))}
          </section>



          {/* AWARDS */}
          <section className="mb-9">
            <h2 className="text-sm font-bold tracking-[2px] mb-3">
              AWARDS
            </h2>
            <div className="w-10 h-[3px] bg-[#6D9691] mb-4"></div>

            {formData?.awards?.map((award) => (
              <div key={award.id} className="mb-4 break-words">
                <h3 className="text-sm font-bold">
                  {award.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {award.issuingOrganisation}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {award.date}
                </p>
                <p className="text-xs text-gray-600 leading-5 mt-2 whitespace-pre-wrap">
                  {award.description}
                </p>
              </div>
            ))}
          </section>

        </div> 
      </div>
    </div>
  );
};

export default GraduateTemplate2;