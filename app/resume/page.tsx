"use client"

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-white text-black p-8 max-w-4xl mx-auto">
      <style jsx global>{`
        @media print {
          body { margin: 0; }
          .no-print { display: none; }
        }
      `}</style>

      {/* Header */}
      <div className="text-center mb-8 border-b-2 border-gray-300 pb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">SHUBHAM PARETA</h1>
        <h2 className="text-xl text-gray-700 mb-4">Full Stack Developer | MEAN Stack Developer</h2>
        <div className="flex justify-center items-center space-x-6 text-sm text-gray-600">
          <span>📞 +91-9602650160</span>
          <span>✉ paretashubham2210@gmail.com</span>
          <span>📍 Surat, India</span>
        </div>
        <div className="flex justify-center items-center space-x-6 text-sm text-gray-600 mt-2">
          <span>🔗 github.com/Shub221098</span>
          <span>💼 linkedin.com/in/shubham-pareta-033b021b8</span>
        </div>
      </div>

      {/* Professional Summary */}
      <section className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">PROFESSIONAL SUMMARY</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          Experienced Full Stack Developer with nearly 2 years in building and deploying efficient and scalable web
          applications. Proficient in JavaScript, Angular, Node.js, MongoDB, and cloud platforms like AWS. Skilled in
          designing REST APIs, microservices, working in agile environments, and frontend/backend technologies, with a
          strong focus on performance optimization and user experience. Strong problem-solving abilities with a keen
          focus on delivering high-quality solutions efficiently.
        </p>
      </section>

      {/* Work Experience */}
      <section className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">WORK EXPERIENCE</h3>
        <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-bold text-gray-900">La Net Team Software Solution Pvt Ltd.</h4>
              <p className="text-sm font-semibold text-gray-800">Full Stack Developer</p>
            </div>
            <span className="text-sm text-gray-600">(January 2023 – Present)</span>
          </div>
          <ul className="text-sm text-gray-700 space-y-1 ml-4">
            <li>
              • Developed dynamic web applications using MongoDB, Express.js, Angular, and Node.js, enhancing system
              functionality.
            </li>
            <li>• Designed responsive front-end interfaces with Angular, improving user experience.</li>
            <li>• Integrated RESTful APIs and optimized back-end services with Node.js for better performance.</li>
            <li>• Collaborated with business analysts to gather and understand user requirements.</li>
            <li>• Conducted unit testing and debugging to ensure application reliability and scalability.</li>
            <li>• Contributed to the full software development lifecycle from design to deployment.</li>
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">EDUCATION</h3>
        <div className="mb-2">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-bold text-gray-900">Shantilal Shah Government Engineering College</h4>
              <p className="text-sm text-gray-800">B.Tech in Electrical Engineering</p>
            </div>
            <span className="text-sm text-gray-600">(2015-2019) | Bhavnagar, Gujarat</span>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-bold text-gray-900">Mar Georgios Memorial School</h4>
              <p className="text-sm text-gray-800">Higher Secondary Education (12th)</p>
            </div>
            <span className="text-sm text-gray-600">(2013-2015) | Vadodara, Gujarat</span>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">PROJECTS</h3>

        <div className="mb-6">
          <h4 className="font-bold text-gray-900 mb-2">BatchSkipTracing (Real Estate SaaS Solutions)</h4>
          <p className="text-sm text-gray-700 mb-2 leading-relaxed">
            BatchSkipTracing is a powerful SaaS product by BatchService that combines property and homeowner data to
            provide actionable insights for businesses. It helps uncover key contact details for property owners,
            including emails, phone numbers, mailing addresses, and ownership information, supporting data-driven
            decision-making and growth.
          </p>
          <ul className="text-sm text-gray-700 space-y-1 ml-4 mb-2">
            <li>• Developed processes to enrich property owner contact details.</li>
            <li>• Integrated Socket.IO and Redis for real-time data updates.</li>
            <li>• Replace old price plan mechanism to new mechanism.</li>
            <li>• Migrated tax calculation from Avalara to Stripe Tax for better accuracy and compliance.</li>
            <li>• Updated file processing logic to handle different types of file errors efficiently.</li>
            <li>• Implemented coupon code functionality for promotional discounts.</li>
            <li>• Implemented OAuth for secure API authentication.</li>
            <li>• Integrated ElasticSearch for fast data retrieval.</li>
          </ul>
          <p className="text-xs text-gray-600">
            <strong>Technologies Used:</strong> Angular, Node.js, Socket.io, ElasticSearch, AWS S3, Redis, Bull, OAuth,
            AWS Lambda, AWS CloudWatch, PM2, GTM, RudderStack, Stripe, SendGrid
          </p>
        </div>

        <div className="mb-6">
          <h4 className="font-bold text-gray-900 mb-2">CRM Enrichment with Podio Integration</h4>
          <p className="text-sm text-gray-700 mb-2 leading-relaxed">
            This project integrates Podio, a collaborative work management platform, to streamline real estate data
            updates. It automates the process of fetching address details from Podio apps, enriching them with property
            insights (e.g., value, ownership details) from third-party APIs, and updating the data back into Podio.
          </p>
          <ul className="text-sm text-gray-700 space-y-1 ml-4 mb-2">
            <li>
              • Integrated Podio authentication using OAuth for secure access and implemented automatic token refresh
              every 8 hours.
            </li>
            <li>
              • Automated real estate data enrichment by integrating Podio with third-party APIs and handling Podio API
              restrictions while adding or updating real estate insights.
            </li>
            <li>
              • Created a dedicated Podio app to manage and update property insights with real-time sync via hooks.
            </li>
            <li>• Provided users the option to disable updates for specific items.</li>
            <li>• Developed an address identification and duplicate detection system for accurate data processing.</li>
            <li>• Implemented a daily cron job to sync the latest data with Podio automatically.</li>
          </ul>
          <p className="text-xs text-gray-600">
            <strong>Technologies Used:</strong> Angular, Node.js, Socket.io, AWS S3, Redis, Bull, OAuth, AWS Lambda, AWS
            CloudWatch, PM2, SendGrid
          </p>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">TECHNICAL SKILLS</h3>
        <div className="grid grid-cols-1 gap-2 text-sm text-gray-700">
          <p>
            <strong>Languages & Frameworks:</strong> HTML, CSS, Angular, Node.js, Java, MongoDB, JavaScript, GraphQL,
            Typescript, Spring Boot
          </p>
          <p>
            <strong>Cloud & AWS:</strong> AWS S3, AWS Secret Manager, AWS Queue, AWS Lambda
          </p>
          <p>
            <strong>Tools:</strong> Git, GitHub, JIRA, BitBucket, Confluence
          </p>
          <p>
            <strong>Caching & Queuing:</strong> Redis, Bull Queue
          </p>
          <p>
            <strong>API & Payment:</strong> Postman, Stripe
          </p>
          <p>
            <strong>Testing & Debugging:</strong> Jest, Mocha
          </p>
          <p>
            <strong>Logging & Monitoring:</strong> PM2, AWS CloudWatch, GTM, RudderStack
          </p>
        </div>
      </section>

      {/* Languages */}
      <section className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">LANGUAGES</h3>
        <div className="flex space-x-8 text-sm text-gray-700">
          <span>• English</span>
          <span>• Hindi</span>
        </div>
      </section>

      {/* Print Button */}
      <div className="no-print text-center mt-8">
        <button
          onClick={() => window.print()}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Print Resume
        </button>
      </div>
    </div>
  )
}
