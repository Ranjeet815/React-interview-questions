import React, { useState } from 'react'

function MultiStepForm() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', lasname: '', email: '', password: '', conformPass: '' })

  return (
    <div>
      {step == '1' && <>

        <h1>step 1 user details </h1>
        <label>Name</label>
        <input type='text' value={form.name} onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })} />
        <label>Last Name</label>
        <input type='text' value={form.lasname} onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })} />
        <button onClick={() => setStep(2)}>Next</button>
      </>}
      {step == '2' && <>
        <h1>step 2 account details </h1>
        <label>Name</label>
        <input type='text' value={form.name} onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })} />
        <label>Last Name</label>
        <input type='text' value={form.lasname} onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })} />
        <button onClick={() => setStep(step - 1)}>Prev</button>
        <button onClick={() => setStep(step + 1)}>Next</button>

      </>
      }
      {step == '3' && <>
        <h1>step 3 preview details </h1>
        <label>Name</label>
        <input type='text' value={form.name} onChange={(e) => setForm({
          ...form,
          [e.target.name]: e.target.value
        })} />
        <label>Last Name</label>
        <input type='text' value={form.lasname} onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })} />
        <button onClick={() => setStep(step - 1)}>Prev</button>


      </>
      }

    </div>
  )
}

export default MultiStepForm
