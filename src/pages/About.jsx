import React from 'react'

const About = () => {
    return (
        <div className="px-6 py-10  mx-auto">
            <h1 className="text-3xl font-bold text-blue-600 mb-4">
                About UserAPP
            </h1>

            <p className="text-gray-700 mb-4">
                UserAPP is a simple user management application built using
                React and React Router.
            </p>

            <p className="text-gray-700 mb-4">
                It allows users to:
            </p>

            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>demonstrate navigation between pages</li>
                <li>parameterized routes</li>
                <li> basic UI elements for a smooth user experience</li>
                <li>Manage user information efficiently</li>
            </ul>

            <p className="text-gray-700 mt-6">
                This project is designed to demonstrate routing
                and clean UI design using modern React practices.
            </p>
        </div>
    )
}

export default About