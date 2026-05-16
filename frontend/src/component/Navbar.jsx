import axios from 'axios'
import React, { useEffect, useState } from 'react'
import API from './backendRouting'

const Navbar = () => {

    const [data, setData] = useState(null)

    const userId = localStorage.getItem('userId')

    console.log(userId, "userId")

    const fetchUser = async () => {
        try {

            const response = await axios.get(
                `${API.FIND_USER_BY_ID.url}?id=${userId}`
            )

            console.log(response.data)

            setData(response.data.body)

        } catch (error) {
            console.log(error, "error")
        }
    }

    useEffect(() => {
        if (userId) {
            fetchUser()
        }
    }, [])

    return (
        <div className="container-fluid">

            <h1>DASHBOARD CONTENT</h1>

            {data && (
                <div>
                    <h2>{data.name}</h2>
                    <p>{data.email}</p>
                </div>
            )}

        </div>
    )
}

export default Navbar