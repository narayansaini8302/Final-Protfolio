import React from 'react'

const Education = () => {
  const education = {
    degree: "B.Tech in Computer Science",
    institution: "JECRC University, Jaipur",
    period: "2023 - 2027",
    cgpa: "8.63"
  }

  return (
    <section id="education" className="bg-gradient-to-br from-gray-50 to-white">
      <div className="section-container">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="section-title">Education</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto rounded-full"></div>
        </div>
        <div className="max-w-3xl mx-auto animate-fade-up">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 card-hover">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
              <h3 className="text-2xl font-bold text-gray-800">{education.degree}</h3>
              <span className="text-indigo-600 font-semibold mt-2 sm:mt-0">{education.cgpa} CGPA</span>
            </div>
            <p className="text-gray-600 text-lg mb-2">{education.institution}</p>
            <p className="text-gray-500">{education.period}</p>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-gray-700">
                <i className="fas fa-graduation-cap text-indigo-600 mr-2"></i>
                Relevant Coursework: Data Structures & Algorithms, OOP, Database Management, Cloud Computing, Full-Stack Development
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education