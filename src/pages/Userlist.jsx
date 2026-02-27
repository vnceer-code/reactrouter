import React from 'react'
import { useEffect } from 'react';
import Card from '../components/Card';

const Userlist = ({ getUsers, users }) => {

    useEffect(() => {
        getUsers();
    }, [])

    return (
        <>
            <h1 className='font-bold text-3xl text-blue-600 text-center leading-loose capitalize mt-10'>Users List</h1>
            <div className="container mx-auto mt-10 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

                {
                    users.map((user) => {
                        return (
                            <Card key={user.id} user={user} />
                        )
                    })
                }
            </div>
        </>
    )
}

export default Userlist