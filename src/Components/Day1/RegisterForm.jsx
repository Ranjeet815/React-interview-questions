import React, { useState } from 'react'

function RegisterForm() {
  const [form, setForm] = useState({
    name: '',
    lastName: '',
    email: '',
    password: '',
    confirmPass: ''
  })

  const onSubmit = (e) => {
    e.preventDefault()
    console.log(form)
  }

  return (
    <div>
      <form onSubmit={onSubmit}>
        <h2>Register Form</h2>

        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({
            ...form,
            [e.target.name]: e.target.value
          })}
        />

        <label>Last name</label>
        <input
          type="text"
          name="lastName"
          placeholder="Last name"
          value={form.lastName}
          onChange={(e) => setForm({
            ...form,
            [e.target.name]: e.target.value
          })}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({
            ...form,
            [e.target.name]: e.target.value
          })}
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({
            ...form,
            [e.target.name]: e.target.value
          })}
        />

        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPass"
          placeholder="Confirm Password"
          value={form.confirmPass}
          onChange={(e) => setForm({
            ...form,
            [e.target.name]: e.target.value
          })}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default RegisterForm
