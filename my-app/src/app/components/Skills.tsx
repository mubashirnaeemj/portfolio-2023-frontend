import React from "react";

const Skills = () => {
  return (
    <div id="skills" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Programming Languages */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Programming Languages
            </h3>
            <ul className="list-none space-y-2">
              <li>
                <span className="font-medium text-gray-600">Python</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">C++</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">SQL</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">SQLite3</span>
              </li>
            </ul>
          </div>

          {/* Frontend Development */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Frontend Development
            </h3>
            <ul className="list-none space-y-2">
              <li>
                <span className="font-medium text-gray-600">Next.js</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">Tailwind CSS</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">
                  Responsive Web Design
                </span>
              </li>
              <li>
                <span className="font-medium text-gray-600">UI/UX Principles</span>
              </li>
            </ul>
          </div>

          {/* Backend Development */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Backend Development
            </h3>
            <ul className="list-none space-y-2">
              <li>
                <span className="font-medium text-gray-600">Node.js</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">API Development</span>
              </li>
            </ul>
          </div>

          {/* Database Management */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Database Management
            </h3>
            <ul className="list-none space-y-2">
              <li>
                <span className="font-medium text-gray-600">
                  SQL Databases (MySQL, SQLite)
                </span>
              </li>
            </ul>
          </div>

          {/* Data Analysis */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Data Analysis
            </h3>
            <ul className="list-none space-y-2">
              <li>
                <span className="font-medium text-gray-600">Data Cleaning</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">
                  Data Visualization
                </span>
              </li>
              <li>
                <span className="font-medium text-gray-600">
                  Statistical Analysis
                </span>
              </li>
            </ul>
          </div>

          {/* Soft Skills */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Soft Skills
            </h3>
            <ul className="list-none space-y-2">
              <li>
                <span className="font-medium text-gray-600">
                  Problem-Solving
                </span>
              </li>
              <li>
                <span className="font-medium text-gray-600">
                  Communication (Written & Verbal)
                </span>
              </li>
              <li>
                <span className="font-medium text-gray-600">Teamwork</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">Time Management</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">Adaptability</span>
              </li>
              <li>
                <span className="font-medium text-gray-600">
                  Critical Thinking
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;