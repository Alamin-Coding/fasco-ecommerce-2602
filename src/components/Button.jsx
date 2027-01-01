import React from 'react'

const Button = ({Tagname="button" ,children,className, ...props}) => {
  return (
    <>
    
    <Tagname className={`${className} py-5 px-12 rounded-[10px]`} {...props}>{children}</Tagname>
    
    </>
  )
}

export default Button