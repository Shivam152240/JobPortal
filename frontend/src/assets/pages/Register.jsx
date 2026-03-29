import React from 'react'
import './Register.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Register = () => {
  const navigate = useNavigate();
  const [form , setForm] = useState({
    name: '',
    email:'',
    role:'jobseeker',
    password:''
  });
  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) => ({...prev, [name]: value}));
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const res = await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registration successful");
      navigate("/login");
    }
    catch(error){
      alert(error.response?.data?.message || "Registration failed");
    }
  }
  return (
    <div className='register-container'>
      <h2 className='login text-center'>Register</h2>
      <form onSubmit={handleSubmit}>
       <div className=" input1 form-floating mb-3">
        <input type="text" className="form-control" name='name' value={form.name} onChange={handleChange} id="floatingInput" placeholder="Full Name" />
        <label htmlFor="floatingInput">Full Name</label>
      </div>
      <div className=" input1 form-floating mb-3">
        <input type="email" className="form-control" name='email' value={form.email} onChange={handleChange} id="floatingInput" placeholder="name@example.com" />
        <label htmlFor="floatingInput">Email address</label>
      </div>
       <div className=" input1 form-floating mb-3">
        <select className="form-select" name='role' value={form.role} onChange={handleChange} id="floatingSelect">
          <option value="jobseeker">Job Seeker</option>
          <option value="employer">Employer</option>
        </select>
        <label htmlFor="floatingSelect">Role</label>
      </div>
      <div className=" input2 form-floating">
        <input type="password" className="form-control" name='password' value={form.password} onChange={handleChange} id="floatingPassword" placeholder="Password" />
        <label htmlFor="floatingPassword">Password</label>
        <button className='btn'>Register</button>
        <p className='text-center'>Don't have an account? <a href="/login">Login</a></p>
      </div>
      </form>
    </div>
  )
}

export default Register