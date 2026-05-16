import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import API from './backendRouting'
import { useNavigate, useParams } from 'react-router-dom'
const Login = () => {

    const [data, setData] = useState({
            name: "",
            email: "",
            password: ""
        })
    const navigate = useNavigate()
        const handleChange = (e) => {
            console.log(e.target)
    
            setData({ ...data, [e.target.name]: e.target.value })
        }

         const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await axios.post(API.LOGIN.url , data)
            console.log(response, "response")

            localStorage.setItem( "userId" , response.data?.body?._id)
            setData(response.data.body)
            navigate("/navbar")

        } catch (error) {
            console.log(error)
        }
    }
  return (
    <div className="container">
        <h1>Login</h1>

         <form onSubmit={handleSubmit}>
              
                <div className="mb-3">
                    <label className="form-label">
                        Email address
                    </label>
                    <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={data.email}
                        onChange={handleChange}
                    />

                </div>
                <div className="mb-3">
                    <label className="form-label">
                        Password
                    </label>
                    <input
                        type="password"
                        className="form-control"
                        name='password'
                        value={data.password}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    Login
                </button>
            </form>

    </div>
  )
}

export default Login