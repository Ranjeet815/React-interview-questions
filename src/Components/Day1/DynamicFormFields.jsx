import React, { useState } from 'react'

function DynamicFormFields() {
  const [fields, setFields] = useState([])

  const [field, setField] = useState({
    type: 'text',
    value: ''
  })

  const addField = () => {
    setFields([...fields, field])

    setField({
      type: 'text',
      value: ''
    })
  }

  const removeField = (index) => {
    setFields(fields.filter((_, i) => i !== index))
  }

  return (
    <div>
      <h2>Dynamic Form</h2>

      <select
        value={field.type}
        onChange={(e) => setField({
          ...field,
          type: e.target.value
        })}
      >
        <option value="text">Text</option>
        <option value="number">Number</option>
        <option value="date">Date</option>
      </select>

      <button onClick={addField}>
        Add Field
      </button>

      {fields.map((item, index) => (
        <div key={index}>
          <input
            type={item.type}
            value={item.value}
            placeholder={`Enter ${item.type}`}
            onChange={(e) => {
              const newFields = [...fields]
              newFields[index].value = e.target.value
              setFields(newFields)
            }}
          />

          <button onClick={() => removeField(index)}>
            Remove
          </button>
        </div>
      ))}

      <button onClick={() => console.log(fields)}>
        Submit
      </button>
    </div>
  )
}

export default DynamicFormFields