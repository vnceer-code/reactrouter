import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from "react-router-dom";


const Userdetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [currentuser, setCurrentuser] = useState(null);
    useEffect(() => {
        getCurrentUser();
    }, [id]);
    const getCurrentUser = async () => {
        const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        console.log(res.data);
        setCurrentuser(res.data);

    };
    if (!currentuser) {
        return <h2 className='text-center'>Loading......</h2>
    }


    return (
        <div className='flex flex-col items-center justify-center'>
            <div className=' shadow-xl w-200 text-center mt-20 p-10'>
                <h2 className='text-blue-600 text-3xl font-bold mt-4'>{currentuser.name}</h2>
                <p className='text-gray-500 text-2xl font-bold mt-4'><span className="font-semibold"> Email:</span>{currentuser.email}</p>
                <p className='text-gray-600 text-xl font-bold mt-4'><span className="font-semibold"> Phone:</span>{currentuser.phone}</p>

                <p className='text-gray-600 text-xl mt-4'><span className="font-semibold"> Website:</span> {currentuser.website}</p>

                <p className='text-gray-600 text-xl mt-4'>
                    <span className="font-semibold"> Company:</span> {currentuser.company.name}
                </p>

                <p className='text-gray-600 text-xl mt-4'>
                    <span className="font-semibold"> Address:</span>{" "}
                    {currentuser.address.street}, {currentuser.address.city}
                </p>

                <button onClick={() => navigate("/users")}
                    className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg  hover:bg-blue-600 hover:text-white mt-4">
                    Go Back
                </button>
            </div>

        </div>
    )
}

export default Userdetails