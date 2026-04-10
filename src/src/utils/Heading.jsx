import React from 'react'

function Heading({heading="What make us Different" , subText=""}) {
  return (
    <div className='flex flex-col items-center gap-2'>
        <h2 className='text-4xl font-semibold text-[#a51c30] '>{heading}</h2>
        {
            subText && (<h6 className='text-lg font-semibold w-1/2 text-center'>{subText}</h6>)
        }
        
    </div>
  )
}

export default Heading