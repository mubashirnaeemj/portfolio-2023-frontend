import React from "react";

const Projects = () => {
  return (
    <div id="projects" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Personal Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Sales Data Analysis and Visualization */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Sales Data Analysis and Visualization (01/2025 - 02/2025)
            </h3>
            <p className="text-gray-600 mb-4">
              Conducted a comprehensive analysis of sales data to identify
              trends, patterns, and insights. Performed data cleaning and
              manipulation using Python (Pandas) to ensure data quality and
              consistency. Created interactive dashboards and visualizations
              using Power BI and Tableau to present key performance indicators
              (KPIs) and sales trends.
            </p>
          </div>

          {/* Final Year Project Management System Website */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Final Year Project Management System Website (09/2023 - 01/2024)
            </h3>
            <p className="text-gray-600 mb-4">
              Developed a web-based system to streamline the management of final
              year projects. Utilized Next.js, TypeScript, and Tailwind CSS for
              front-end development. Implemented backend functionality using
              Node.js and a SQL database. Incorporated data analysis techniques
              (Python, SQL) to track project progress and generate reports.
            </p>
          </div>

          {/* Picture Gallery Project */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Picture Gallery Project (02/2023 - 04/2023)
            </h3>
            <p className="text-gray-600 mb-4">
              Developed a picture gallery website using Next.js 13 and
              Cloudinary. Implemented features for uploading, viewing, and
              managing images. Integrated Cloudinary for image storage,
              optimization, and delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;