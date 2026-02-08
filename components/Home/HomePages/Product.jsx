import React from 'react'

const Product = () => {
  return (
   <div className="relative flex-1 bg-black border rounded-2xl border-white p-6"  style={{
          backgroundImage: "url('/Section 1/A1.png'), url('/Section 1/A2.png')",
          backgroundPosition: "90% 25%, 10% 95%",
          backgroundSize: "90px 90px, 90px 90px",
          backgroundRepeat: "no-repeat",
        }}>
         <div className=' h-230  ' style={{
            backgroundImage: "url('/Section 5/BG.png')",
           backgroundSize:"400px 600px",
             backgroundRepeat: "no-repeat",
              backgroundPosition: "8% 40%",
          }}>

<img src="/Section 5/B1.png" className='absolute top-50 ml-50'
 style={{zIndex:10,
   backdropFilter: "blur(4px)",
 }}/>
<img src="/Section 5/C1.png" className='absolute top-75 ml-40'
 style={{zIndex:10,
  
 }}/>
            
            <div className='flex flex-row '>
              <img src="/Section 5/D1.png" className='absolute top-140 ml-35'/>
               <img src="/Section 5/D2.png" className='absolute top-140 ml-45'/>
                <img src="/Section 5/D3.png"  className='absolute top-140 ml-55'
                 style={{
    zIndex: 100,
    backdropFilter: "blur(4px)",
  }}/>
                 <img src="/Section 5/D4.png" className='absolute top-140 ml-90'/>
            </div>
             <div className="absolute bottom-70 left-0 w-full px-20 top-200">
        <p className="text-white text-2xl">Product Beta/Testing</p>
        <span className="text-white text-balance">
          Protect pre-launched APIs from public exposure while skipping full auth setup
        </span>
      </div>

         </div>
          

        </div>
  )
}

export default Product
