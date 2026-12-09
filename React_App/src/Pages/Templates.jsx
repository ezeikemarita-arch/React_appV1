import { useState } from 'react';
import Header from '../Home_Components/Header';
import ModernTemplate1 from '../Template_Component/ModernTemplate1';
import ModernTemplate2 from '../Template_Component/ModernTemplate2';
import ModernTemplate3 from '../Template_Component/ModernTemplate3';
import ModernTemplate4 from '../Template_Component/ModernTemplate4';
import ModernTemplate5 from '../Template_Component/ModernTemplate5';
import ModernTemplate6 from '../Template_Component/ModernTemplate6';

import { Link, useSearchParams} from 'react-router-dom';

import ProfessionalTemplate1 from '../Template_Component/ProfessionalTemplate1';
import ProfessionalTemplate2 from '../Template_Component/ProfessionalTemplate2';
import ProfessionalTemplate3 from '../Template_Component/ProfessionalTemplate3';
import ProfessionalTemplate4 from '../Template_Component/ProfessionalTemplate4';
import ProfessionalTemplate5 from '../Template_Component/ProfessionalTemplate5';
import ProfessionalTemplate6 from '../Template_Component/ProfessionalTemplate6';

import GraduateTemplate1 from '../Template_Component/GraduateTemplate1';
import GraduateTemplate2 from '../Template_Component/GraduateTemplate2';
import GraduateTemplate3 from '../Template_Component/GraduateTemplate3';





function Templates(){

  const [searchParams] = useSearchParams();

  const [activeCategory, setActiveCategory] = useState (
    searchParams.get("category") || "Modern"
  );

  const [previewTemplate, setPreviewTemplate] = useState(null);

  const sampleFormData = {
  fullName: "Alex Morgan",
  email: "alex.morgan@email.com",
  phoneNumber: "+234 801 234 5678",
  location: "Lagos, Nigeria",
  linkedIn: "linkedin.com/in/alexmorgan",
  portfolio: "alexmorgan.dev",

  professionalSummary:
  "A motivated and detail-oriented Computer Science graduate with a strong foundation in software development. Passionate about solving problems, learning new technologies and building practical digital solutions.",

  skills: [
    "Java Programming",
    "Problem Solving",
    "Communication",
    "Team Collaboration",
    "Time Management",
    "HTML and CSS",
  ],

  educations: [
    {
      id: 1,
      name: "University of Lagos",
      qualification: "B.Sc.",
      fieldOfStudy: "Computer Science",
      startDate: "2021",
      graduationDate: "2025",
    },
  ],

  workExperience: [
    {
      id: 1,
      jobTitle: "Junior Software Developer",
      company: "BrightTech Solutions",
      employmentType: "Internship",
      location: "Lagos",
      startDate: "June 2024",
      endDate: "December 2024",
      description:
        "Assisted with software development, testing and debugging. Collaborated with team members to improve application functionality.",
    },
  ],

  certifications: [
    {
      id: 1,
      name: "Java Programming",
      organisation: "Online Learning Academy",
      issueDate: "2025",
      credentialUrl: "",
    },
  ],

  projects: [
    {
      id: 1,
      name: "Student Management System",
      description:
        "Developed an application to organize student records and simplify academic administration.",
      technologies: "Java, MySQL",
      projectUrl: "",
    },
  ],

  languages: [
    {
      id: 1,
      name: "English",
      proficiency: "Fluent",
    },
  ],

  awards: [
    {
      id: 1,
      name: "Academic Excellence Award",
      issuingOrganisation: "University of Lagos",
      date: "2025",
      description: "Recognized for outstanding academic performance.",
    },
  ],

  voluntaryExperiences: [
    {
      id: 1,
      name: "Community Development Initiative",
      role: "Volunteer",
      startDate: "2023",
      endDate: "2024",
      description: "Participated in community outreach and educational activities.",
    },
  ],
};

  return(
    <>
      <Header/>

      <main className='mt-15'>
        {/* HERO SECTION */}
        <section className='bg-[#080D2B] text-white text-center py-20 px-6 relative'>
          <h1 className='text-4xl md:text-5xl font-bold mb-4'>Choose Your <span className='bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#A855F7] bg-clip-text text-transparent'>CV Template</span></h1>
          <p className='text-gray-300 max-w-150 mx-auto text-lg'>Pick a design that fits your style and profession. You can preview and use any template for your CV.</p>
        </section>



        {/* CATEGORY NAVIGATION */}
        <section className="py-10 px-4 sm:px-6">
          <div className="flex justify-center">
            <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-4 py-2 px-2 sm:px-4 bg-[#080D2B] border border-gray-500 rounded-full max-w-full">

              <button
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all ${
                  activeCategory === "Modern"
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:text-white"
                }`}
                onClick={() => setActiveCategory("Modern")}
              >
                Modern
              </button>

              <button
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all ${
                  activeCategory === "Professional"
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:text-white"
                }`}
                onClick={() => setActiveCategory("Professional")}
              >
                Professional
              </button>

              <button
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all ${
                  activeCategory === "Graduate"
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:text-white"
                }`}
                onClick={() => setActiveCategory("Graduate")}
              >
                Graduate
              </button>

            </div>
          </div>
        </section>





        {/* MODERN TEMPLATES */}
        <section className=''>
          {activeCategory === "Modern" && (
            <div className='ml-6 mt-8'>
              <h2 className='font-bold text-2xl text-[#080D2B]'>Modern CV Templates</h2>
              <p className='text-sm text-gray-600'>Clean, stylish and contemporary design</p>
            </div>
          )}


          <div className="px-8 py-9">
            {activeCategory === "Modern" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-8 gap-10">

                {/* MODERN TEMPLATE 1 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ModernTemplate1 />
                    </div>
                  </div>

                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    


                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ModernTemplate1")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ModernTemplate1" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>




                {/* MODERN TEMPLATE 2 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ModernTemplate2 />
                    </div>
                  </div>


                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ModernTemplate2")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ModernTemplate2" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>



                {/* MODERN TEMPLATE 3 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ModernTemplate3 />
                    </div>
                  </div>

                  
                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ModernTemplate3")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ModernTemplate3" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>



                {/* MODERN TEMPLATE 4 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ModernTemplate4 />
                    </div>
                  </div>

                  
                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ModernTemplate4")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ModernTemplate4" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>




                {/* MODERN TEMPLATE 5 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ModernTemplate5
                        formData={{
                          fullName: "Alex Johnson",
                          professionalTitle: "Software Developer",
                          email: "alexjohnson@email.com",
                          phoneNumber: "+234 801 234 5678",
                          location: "Lagos, Nigeria",
                          linkedIn: "linkedin.com/in/alexjohnson",
                          portfolio: "alexjohnson.dev",
                          professionalSummary:
                            "Creative and detail-oriented software developer with experience building responsive web applications and solving technical problems.",
                          skills: [
                            "React.js",
                            "JavaScript",
                            "HTML & CSS",
                            "Tailwind CSS",
                            "Problem Solving",
                          ],
                          educations: [
                            {
                              id: 1,
                              qualification: "B.Sc. Computer Science",
                              name: "University of Lagos",
                              fieldOfStudy: "Computer Science",
                              startDate: "2022",
                              graduationDate: "2026",
                            },
                          ],
                          workExperience: [
                            {
                              id: 1,
                              jobTitle: "Frontend Developer",
                              company: "Tech Solutions",
                              employmentType: "Full-time",
                              location: "Lagos",
                              startDate: "2024",
                              endDate: "Present",
                              description:
                                "Developed responsive websites and improved user experiences using React and Tailwind CSS.",
                            },
                          ],
                          certifications: [
                            {
                              id: 1,
                              name: "React Development",
                              organisation: "Online Academy",
                              issueDate: "2025",
                              credentialUrl: "example.com/certificate",
                            },
                          ],
                          projects: [
                            {
                              id: 1,
                              name: "Portfolio Website",
                              description: "Designed and developed a personal portfolio website.",
                              technologies: "React, Tailwind CSS",
                              projectUrl: "alexjohnson.dev",
                            },
                          ],
                          languages: [
                            {
                              id: 1,
                              name: "English",
                              proficiency: "Fluent",
                            },
                          ],
                        }}
                      />
                    </div>
                  </div>

                  
                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ModernTemplate5")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ModernTemplate5" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>





                {/* MODERN TEMPLATE 6 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                     <ModernTemplate6
                      formData={{
                        fullName: "Alex Johnson",
                        professionalTitle: "Software Developer",
                        email: "alexjohnson@email.com",
                        phoneNumber: "+234 801 234 5678",
                        location: "Lagos, Nigeria",
                        linkedIn: "linkedin.com/in/alexjohnson",
                        portfolio: "alexjohnson.dev",
                        professionalSummary:
                          "Creative and detail-oriented software developer with experience building responsive web applications and solving technical problems.",
                        skills: [
                          "React.js",
                          "JavaScript",
                          "HTML & CSS",
                          "Tailwind CSS",
                          "Problem Solving",
                        ],
                        educations: [
                          {
                            id: 1,
                            qualification: "B.Sc. Computer Science",
                            name: "University of Lagos",
                            fieldOfStudy: "Computer Science",
                            startDate: "2022",
                            graduationDate: "2026",
                          },
                        ],
                        workExperience: [
                          {
                            id: 1,
                            jobTitle: "Frontend Developer",
                            company: "Tech Solutions",
                            employmentType: "Full-time",
                            location: "Lagos",
                            startDate: "2024",
                            endDate: "Present",
                            description:
                              "Developed responsive websites and improved user experiences using React and Tailwind CSS.",
                          },
                        ],
                        certifications: [
                          {
                            id: 1,
                            name: "React Development",
                            organisation: "Online Academy",
                            issueDate: "2025",
                            credentialUrl: "example.com/certificate",
                          },
                        ],
                        projects: [
                          {
                            id: 1,
                            name: "Portfolio Website",
                            description: "Designed and developed a personal portfolio website.",
                            technologies: "React, Tailwind CSS",
                            projectUrl: "alexjohnson.dev",
                          },
                        ],
                        languages: [
                          {
                            id: 1,
                            name: "English",
                            proficiency: "Fluent",
                          },
                        ],
                      }}
                    />
                    </div>
                  </div>

                  
                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ModernTemplate6")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ModernTemplate6" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        </section>
        






        {/* PROFESSIONAL TEMPLATES */}
        <section className=''>
          {activeCategory === "Professional" && (
            <div className='ml-6 mt-8'>
              <h2 className='font-bold text-2xl text-[#080D2B]'>Professional CV Templates</h2>
              <p className='text-sm text-gray-600'>Formal, polished and corporate feel</p>
            </div>
          )}


          <div className="px-8 py-9">
            {activeCategory === "Professional" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {/* PROFESSIONAL TEMPLATE 1 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ProfessionalTemplate1 />
                    </div>
                  </div>

                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ProfessionalTemplate1")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ProfessionalTemplate1" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>




                {/* PROFESSIONAL TEMPLATE 2 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ProfessionalTemplate2 />
                    </div>
                  </div>


                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ProfessionalTemplate2")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ProfessionalTemplate2" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>



                {/* PROFESSIONAL TEMPLATE 3 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ProfessionalTemplate3 />
                    </div>
                  </div>

                  
                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ProfessionalTemplate3")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ProfessionalTemplate3" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>


                {/* PROFESSIONAL TEMPLATE 4 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ProfessionalTemplate4
                        formData={{
                          fullName: "Alex Johnson",
                          professionalTitle: "Software Developer",
                          email: "alexjohnson@email.com",
                          phoneNumber: "+234 801 234 5678",
                          location: "Lagos, Nigeria",
                          linkedIn: "linkedin.com/in/alexjohnson",
                          portfolio: "alexjohnson.dev",
                          professionalSummary:
                            "Creative and detail-oriented software developer with experience building responsive web applications and solving technical problems.",
                          skills: [
                            "React.js",
                            "JavaScript",
                            "HTML & CSS",
                            "Tailwind CSS",
                            "Problem Solving",
                          ],
                          educations: [
                            {
                              id: 1,
                              qualification: "B.Sc. Computer Science",
                              name: "University of Lagos",
                              fieldOfStudy: "Computer Science",
                              startDate: "2022",
                              graduationDate: "2026",
                            },
                          ],
                          workExperience: [
                            {
                              id: 1,
                              jobTitle: "Frontend Developer",
                              company: "Tech Solutions",
                              employmentType: "Full-time",
                              location: "Lagos",
                              startDate: "2024",
                              endDate: "Present",
                              description:
                                "Developed responsive websites and improved user experiences using React and Tailwind CSS.",
                            },
                          ],
                          certifications: [
                            {
                              id: 1,
                              name: "React Development",
                              organisation: "Online Academy",
                              issueDate: "2025",
                              credentialUrl: "example.com/certificate",
                            },
                          ],
                          projects: [
                            {
                              id: 1,
                              name: "Portfolio Website",
                              description: "Designed and developed a personal portfolio website.",
                              technologies: "React, Tailwind CSS",
                              projectUrl: "alexjohnson.dev",
                            },
                          ],
                          languages: [
                            {
                              id: 1,
                              name: "English",
                              proficiency: "Fluent",
                            },
                          ],
                        }}
                      />
                    </div>
                  </div>

                  
                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ProfessionalTemplate4")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ProfessionalTemplate4" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>
                




                {/* PROFESSIONAL TEMPLATE 5 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ProfessionalTemplate5
                      formData={{
                          fullName: "Alex Johnson",
                          professionalTitle: "Software Developer",
                          email: "alexjohnson@email.com",
                          phoneNumber: "+234 801 234 5678",
                          location: "Lagos, Nigeria",
                          linkedIn: "linkedin.com/in/alexjohnson",
                          portfolio: "alexjohnson.dev",
                          professionalSummary:
                            "Creative and detail-oriented software developer with experience building responsive web applications and solving technical problems.",
                          skills: [
                            "React.js",
                            "JavaScript",
                            "HTML & CSS",
                            "Tailwind CSS",
                            "Problem Solving",
                          ],
                          educations: [
                            {
                              id: 1,
                              qualification: "B.Sc. Computer Science",
                              name: "University of Lagos",
                              fieldOfStudy: "Computer Science",
                              startDate: "2022",
                              graduationDate: "2026",
                            },
                          ],
                          workExperience: [
                            {
                              id: 1,
                              jobTitle: "Frontend Developer",
                              company: "Tech Solutions",
                              employmentType: "Full-time",
                              location: "Lagos",
                              startDate: "2024",
                              endDate: "Present",
                              description:
                                "Developed responsive websites and improved user experiences using React and Tailwind CSS.",
                            },
                          ],
                          certifications: [
                            {
                              id: 1,
                              name: "React Development",
                              organisation: "Online Academy",
                              issueDate: "2025",
                              credentialUrl: "example.com/certificate",
                            },
                          ],
                          projects: [
                            {
                              id: 1,
                              name: "Portfolio Website",
                              description: "Designed and developed a personal portfolio website.",
                              technologies: "React, Tailwind CSS",
                              projectUrl: "alexjohnson.dev",
                            },
                          ],
                          languages: [
                            {
                              id: 1,
                              name: "English",
                              proficiency: "Fluent",
                            },
                          ],
                        }}
                      />
                    </div>
                  </div>

                  
                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ProfessionalTemplate5 ")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ProfessionalTemplate5 " }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>




                {/* PROFESSIONAL TEMPLATE 6 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <ProfessionalTemplate6 
                      formData={{
                          fullName: "Alex Johnson",
                          professionalTitle: "Software Developer",
                          email: "alexjohnson@email.com",
                          phoneNumber: "+234 801 234 5678",
                          location: "Lagos, Nigeria",
                          linkedIn: "linkedin.com/in/alexjohnson",
                          portfolio: "alexjohnson.dev",
                          professionalSummary:
                            "Creative and detail-oriented software developer with experience building responsive web applications and solving technical problems.",
                          skills: [
                            "React.js",
                            "JavaScript",
                            "HTML & CSS",
                            "Tailwind CSS",
                            "Problem Solving",
                          ],
                          educations: [
                            {
                              id: 1,
                              qualification: "B.Sc. Computer Science",
                              name: "University of Lagos",
                              fieldOfStudy: "Computer Science",
                              startDate: "2022",
                              graduationDate: "2026",
                            },
                          ],
                          workExperience: [
                            {
                              id: 1,
                              jobTitle: "Frontend Developer",
                              company: "Tech Solutions",
                              employmentType: "Full-time",
                              location: "Lagos",
                              startDate: "2024",
                              endDate: "Present",
                              description:
                                "Developed responsive websites and improved user experiences using React and Tailwind CSS.",
                            },
                          ],
                          certifications: [
                            {
                              id: 1,
                              name: "React Development",
                              organisation: "Online Academy",
                              issueDate: "2025",
                              credentialUrl: "example.com/certificate",
                            },
                          ],
                          projects: [
                            {
                              id: 1,
                              name: "Portfolio Website",
                              description: "Designed and developed a personal portfolio website.",
                              technologies: "React, Tailwind CSS",
                              projectUrl: "alexjohnson.dev",
                            },
                          ],
                          languages: [
                            {
                              id: 1,
                              name: "English",
                              proficiency: "Fluent",
                            },
                          ],
                        }}
                      />
                    </div>
                  </div>

                  
                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("ProfessionalTemplate6")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "ProfessionalTemplate6" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>














        {/* GRADUATE TEMPLATES */}
        <section className=''>
          {activeCategory === "Graduate" && (
            <div className='ml-6 mt-8'>
              <h2 className='font-bold text-2xl text-[#080D2B]'>Graduate CV Templates</h2>
              <p className='text-sm text-gray-600'>Modern, clean and student-friendly</p>
            </div>
          )}


          <div className="px-8 py-9">
            {activeCategory === "Graduate" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {/* GRADUATE TEMPLATE 1 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <GraduateTemplate1 />
                    </div>
                  </div>

                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("GraduateTemplate1")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "GraduateTemplate1" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>




                {/* GRADUATE TEMPLATE 2 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <GraduateTemplate2   />
                    </div>
                  </div>


                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("GraduateTemplate2")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "GraduateTemplate2" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>



                {/* GRADUATE TEMPLATE 3 */}
                <div className="bg-gray-100 rounded-xl shadow-md p-4">
                  <div className="relative h-[500px] overflow-hidden">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 origin-top scale-[0.4]">
                      <GraduateTemplate3 />
                    </div>
                  </div>

                  
                  <div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1E2F4F] mt-4 mb-2"></h3>
                      <p className='text-sm text-gray-500'></p>
                    </div>
                    

                    <div className="flex justify-between mt-4 align-center gap-4">
                      <button
                        onClick={() => setPreviewTemplate("GraduateTemplate3")}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full"
                      >
                        View Preview
                      </button>

                      <Link
                        to="/cv-builder"
                        state={{ selectedTemplate: "GraduateTemplate3" }}
                        className="mt-4 bg-[#080D2B] hover:bg-[#172B3A] text-white font-bold py-2 px-3 rounded w-full text-center"
                      >
                        Use Template
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        </section>
      </main>
      


      {/* TEMPLATE PREVIEW MODAL */}
      {previewTemplate && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
          onClick={() => setPreviewTemplate(null)}
        >
          <div
            className="bg-white w-full max-w-5xl h-[95dvh] sm:h-auto sm:max-h-[90dvh] min-w-0 rounded-xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}
            <div className="flex justify-between items-center px-6 py-4 border-b">
              <h2 className="text-lg font-bold text-[#1E2F4F]">
                Template Preview
              </h2>

              <button
                onClick={() => setPreviewTemplate(null)}
                className="text-2xl text-gray-500 hover:text-black"
              >
                &times;
              </button>
            </div>




            {/* TEMPLATE DISPLAY */}
            <div className="flex-1 overflow-auto bg-gray-200 p-3 sm:p-6 sm:max-h-[55vh]" >
              <div className="w-full min-w-0 flex justify-center [zoom:0.42] sm:[zoom:0.60] md:[zoom:0.75] lg:[zoom:0.90]">

                {previewTemplate === "ModernTemplate1" && (
                  <ModernTemplate1 formData={sampleFormData} />
                )}

                {previewTemplate === "ModernTemplate2" && (
                  <ModernTemplate2 formData={sampleFormData} />
                )}

                {previewTemplate === "ModernTemplate3" && (
                  <ModernTemplate3 formData={sampleFormData} />
                )}

                {previewTemplate === "ProfessionalTemplate1" && (
                  <ProfessionalTemplate1 formData={sampleFormData} />
                )}

                {previewTemplate === "ProfessionalTemplate2" && (
                  <ProfessionalTemplate2 formData={sampleFormData} />
                )}

                {previewTemplate === "ProfessionalTemplate3" && (
                  <ProfessionalTemplate3 formData={sampleFormData} />
                )}

                {previewTemplate === "GraduateTemplate1" && (
                  <GraduateTemplate1 formData={sampleFormData} />
                )}

                {previewTemplate === "GraduateTemplate2" && (
                  <GraduateTemplate2 formData={sampleFormData} />
                )}

                {previewTemplate === "GraduateTemplate3" && (
                  <GraduateTemplate3 formData={sampleFormData} />
                )}

              </div>
            </div>



            {/* MODAL FOOTER */}
            <div className="flex justify-end gap-3 p-2 border-t">
              <button
                onClick={() => setPreviewTemplate(null)}
                className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700"
              >
                Close
              </button>

              <Link
                to="/cv-builder"
                state={{ selectedTemplate: previewTemplate }}
                className="px-5 py-2 rounded-lg bg-[#080D2B] hover:bg-[#172B3A] text-white font-semibold"
              >
                Use Template
              </Link>
            </div>

          </div>
        </div>
      )}

    </>
  )
}

export default Templates;