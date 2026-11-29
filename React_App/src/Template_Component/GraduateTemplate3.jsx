
const GraduateTemplate3 = ({ formData }) => {
  return (
    <div className="w-[800px] min-h-[1100px] bg-white shadow-2xl mx-auto px-10 py-10">

      {/* Header */}
      <div className="border-l-[6px] border-[#3B82A0] pl-6 mb-8">
        <h1 className="text-4xl font-bold text-slate-800 tracking-wide">
          {formData?.fullName || "YOUR NAME"}
        </h1>

        <p className="text-sm font-medium text-[#3B82A0] mt-2 tracking-wider uppercase">
          {formData?.professionalTitle || "RECENT GRADUATE"}
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-xs text-gray-500">
          {formData?.email && <span>{formData.email}</span>}
          {formData?.phoneNumber && <span>{formData.phoneNumber}</span>}
          {formData?.location && <span>{formData.location}</span>}
          {formData?.linkedIn && <span>{formData.linkedIn}</span>}
          {formData?.portfolio && <span>{formData.portfolio}</span>}
        </div>
      </div>

      {/* Professional Summary */}
      <div className="mb-8 bg-slate-50 p-5 rounded-lg max-w-full overflow-hidden break-words">
        <h2 className="text-sm font-bold text-[#3B82A0] tracking-widest mb-3">
          PROFESSIONAL SUMMARY
        </h2>

        <p className="text-xs text-gray-600 leading-7">
          {formData?.professionalSummary || "Your professional summary will appear here."}
        </p>
      </div>





      {/* Main Body */}
      <div className="grid grid-cols-[1.5fr_0.9fr] gap-9">

        {/* Main Column */}
        <div className="break-words whitespace-normal max-w-full overflow-hidden">

          {/* Education */}
          <div className="mb-8">
            <h2 className="text-sm font-bold text-slate-800 tracking-widest border-b-2 border-[#3B82A0] pb-2 mb-5">
              EDUCATION
            </h2>

            
            {formData?.educations?.map((education) => (
              <div key={education.id} className="mb-6 break-words">
                <h3 className="text-sm font-bold text-gray-800">
                  {education.name}
                </h3>

                <p className="text-xs text-gray-600 mt-2">
                  {education.qualification} {education.fieldOfStudy}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  {education.startDate} – {education.graduationDate}
                </p>
              </div>
            ))}
          </div>




          {/* Work Experience */}
          <div className="mb-8">
            <h2 className="text-sm font-bold text-slate-800 tracking-widest border-b-2 border-[#3B82A0] pb-2 mb-5">
              WORK EXPERIENCE
            </h2>

           {formData?.workExperience?.map((experience) => (
              <div key={experience.id} className="mb-6 break-words">
                <h3 className="text-sm font-bold text-gray-800">
                  {experience.jobTitle}
                </h3>

                <p className="text-xs text-[#3B82A0] mt-1">
                  {experience.company}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  {experience.startDate} – {experience.endDate}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {experience.employmentType}
                </p>

                <p className="text-xs text-gray-600 leading-6 mt-3 whitespace-pre-wrap">
                  {experience.description}
                </p>
              </div>
            ))}
          </div>




          {/* Projects */}
          <div className="mb-8">
            <h2 className="text-sm font-bold text-slate-800 tracking-widest border-b-2 border-[#3B82A0] pb-2 mb-5">
              PROJECTS
            </h2>

            {formData?.projects?.map((project) => (
              <div key={project.id} className="mb-5 break-words">
                <h3 className="text-sm font-bold text-gray-800">
                  {project.name}
                </h3>

                <p className="text-xs text-gray-400 mt-1">
                  {project.technologies}
                </p>

                <p className="text-xs text-gray-600 leading-6 mt-2 whitespace-pre-wrap">
                  {project.description}
                </p>

                {project.projectUrl && (
                  <p className="text-xs text-[#3B82A0] mt-2 break-all">
                    {project.projectUrl}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>



        {/* Sidebar */}
        <div className="bg-[#EFF6FA] rounded-lg p-5 break-words whitespace-normal max-w-full overflow-hidden">

          {/* Skills */}
          <div className="mb-9">
            <h2 className="text-sm font-bold text-[#3B82A0] tracking-widest mb-5">
              SKILLS
            </h2>

            <ul className="space-y-3 text-xs text-gray-600">
              {formData?.skills?.map((skill, index) => (
                <li key={index} className="break-words">
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div className="border-t border-blue-200 pt-6">
            <h2 className="text-sm font-bold text-[#3B82A0] tracking-widest mb-5">
              CERTIFICATIONS
            </h2>

            {formData?.certifications?.map((certification) => (
              <div key={certification.id} className="mb-5 break-words">
                <h3 className="text-xs font-bold text-gray-800">
                  {certification.name}
                </h3>

                <p className="text-xs text-gray-500 mt-2">
                  {certification.organisation}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {certification.issueDate}
                </p>

                {certification.credentialUrl && (
                  <p className="text-xs text-[#3B82A0] mt-1 break-all">
                    {certification.credentialUrl}
                  </p>
                )}
              </div>
            ))}
          </div>


          {/* LANGUAGES */}
          <div className="border-t border-blue-200 pt-6 mb-8">
            <h2 className="text-sm font-bold text-[#3B82A0] tracking-widest mb-5">
              LANGUAGES
            </h2>

            {formData?.languages?.map((language) => (
              <div key={language.id} className="mb-4 break-words">
                <p className="text-xs font-bold text-gray-800">
                  {language.name}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {language.proficiency}
                </p>
              </div>
            ))}
          </div>



          {/* AWARDS */}
          <div className="border-t border-blue-200 pt-6">
            <h2 className="text-sm font-bold text-[#3B82A0] tracking-widest mb-5">
              AWARDS
            </h2>

            {formData?.awards?.map((award) => (
              <div key={award.id} className="mb-5 break-words">
                <h3 className="text-xs font-bold text-gray-800">
                  {award.name}
                </h3>

                <p className="text-xs text-gray-500 mt-2">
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraduateTemplate3;
