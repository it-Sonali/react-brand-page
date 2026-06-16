import React from 'react'



const Hero = () => {
  return (
    <main className="hero">
        
       <div className="hero-contant">

        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU 
            WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND
            WE’RE HERE TO HELP YOU WITH OUR SHOES.
        </p>

        <div className='hero-btn'>
            <button>shop now</button>
            <button className="secondary-btn">catagory</button>
        </div>

    
        <div className='shopping'>
          <p>Also Available on</p>
          <div className='brand-icons'>
            <img src="https://thumbs.dreamstime.com/b/icons-sample-psost-setting-428651105.jpg" alt="amazon-logo"/>
            <img src="https://staticprintenglish.theprint.in/wp-content/uploads/2025/12/ANI-20251211122234-696x522.jpg?compress=true&quality=80&w=376&dpr=2.6" alt="flipkart-logo"/>
          </div>
        </div>


        </div>

        <div className="hero-image">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWx2_BdrKCHkfRh1i_0eejws5hpVsIA1QWFnOyzULdFw&s=10" alt="shoe-image"/>
        </div>
        
      
    </main>
  )
}

export default Hero
