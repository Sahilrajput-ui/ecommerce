import React from 'react'

const Error = ({errors, name}) => {
  return (
    <div>
         {errors?.[name] && <p style={{ color: "red" }}>{errors?.[name]?.message}</p>}
    </div>
  )
}

export default Error