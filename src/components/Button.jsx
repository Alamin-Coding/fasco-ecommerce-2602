import React from 'react'

const Button = ({children,className}) => {
  return (
    <>
    
    <button className={`${className}    py-5 px-12 rounded-[10px]`}>{children}</button>
    
    </>
  )
}

export default Button