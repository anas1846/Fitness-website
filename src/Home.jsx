import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import gym from './assets/gym.jpg'
import exercise1 from './assets/exercise1.jpg'
import exercise2 from './assets/exercise2.jpg'
import exercise3 from './assets/exercise3.jpg'
import back from './assets/back.jpg'
import './App.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDumbbell , faCarrot , faChartBar  ,faStopwatch , faStar, faI   } from "@fortawesome/free-solid-svg-icons";
import { faGoogle, faFacebook , faInstagram , faSquareInstagram   } from "@fortawesome/free-brands-svg-icons";
import "leaflet/dist/leaflet.css";
import logo from './assets/logo.png'
import Map from './map.jsx'
import { Link } from "react-router-dom";
function App() {

  const [open, setOpen] = useState(false);
  const reviews = [
  {
    text: "I love the outdoor area! And the atmosphere is also great! It doesn't feel like a commercial gym which is always a plus in my book.",
    name: "Abdul basit",
  },
  {
    text: "Perfect way to keep fit and accomplish your goals, with all the equipment and  support you need.",
    name: "Abdul basit",
  },
  {
    text: "This gym is exactly the supportive atmosphere I needed to stay motivated every day.",
    name: "Abdul basit",
  },
];
const faqs=[
  {
    question:"What are your opening hours?",
    answer:"We are open from 6:00 AM to 10:00 PM, Monday to Sunday."
  },
  {
    question:"How do I access the facility?",
    answer:"We are open from 6:00 AM to 10:00 PM, Monday to Sunday."
  },
  {
    question:"How I do Purchase A Membership?",
    answer:"You can purchase a membership online or at the front desk."
  }
]

const contact=[
  {
    title:"vist us",
    text:"Houston, TX",
    adress:"304 Random Drive, suit 220  "
  },
  {
    title:"vist us",
    text:"Houston, TX",
    adress:"304 Random Drive, suit 220  "
  },
  {
    title:"vist us",
    text:"Houston, TX",
    adress:"304 Random Drive, suit 220  "
  },


]
  return (
    <>
    <div  className='h-screen w-scree text-white bg-black' >
      <div style={{ backgroundImage: `url(${gym})` }} className='w-full h-screen bg-cover bg-center backdrop-blur-3xl '>
        <div className="h-full bg-black/50 p-5 text-white  font-family: 'Inter', sans-serif;
font-weight: 400; ">
         <div className='flex items-center justify-evenly'>
          <div><img src={logo} alt="Fitness" className='h-16 object-cover' /></div>
          <div className=' hidden md:flex gap-6  font-serif '    >
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
             <a href="#">About</a>
            <a href="#">Contact</a>
          </div>
           
          <div className=' hidden md:flex gap-6 '>
          <Link to="/login">  <button className=' text-white px-4 py-2 rounded'>Login</button></Link>
          <Link to="/signup">  <button className='bg-gradient-to-r from-[#7B61FF] to-[#A855F7] text-white px-4 py-2 rounded ml-2'>Sign Up</button></Link>
          </div>
  <button id="menu-btn" className=" md:hidden text-2xl" onClick={() => setOpen(!open)}>
      ☰
    </button>
         </div>

          {open && (
       <div className=' flex flex-col gap-4 p-4 md:hidden align-bottom bg-black/50 items-center text-right'    >
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
             <a href="#">About</a>
            <a href="#">Contact</a>
          </div>

          

          
          
      )} 


< div className='flex items-center justify-center h-[80vh] flex-col text-center gap-5'>
<h1  className='text-2xl md:text-4xl lg:text-6xl font-bold font-serif leading-tight '> Transform Your Body, <br/>One Workout at a Time  </h1>
<p className='text-lg md:text-xl sm:lg text-gray-300 mt-4 mb-4'>Track workouts, monitor progress, and achieve your <br/> fitness goals with FitTrack.</p>
  <button className='bg-gradient-to-r from-[#7B61FF] to-[#A855F7] text-white px-4 py-2 rounded ml-2'>Sign Up Online</button>


</div>
       
       
         </div>
  
       <div className="bg-black/90 text-white pt-12 pb-20 ">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4  sm:grid-cols-2 gap-5">

    <div className="text-center px-6">
      <h2 className="bg-gradient-to-r from-[#7B61FF] to-[#A855F7] bg-clip-text text-transparent text-5xl font-extrabold">500K+</h2>
      <p className="mt-4 text-xl font-semibold tracking-wide">
        Downloads
      </p>
    </div>

    <div className="text-center px-6 border-l border-gray-700 ">
      <h2 className="bg-gradient-to-r from-[#7B61FF] to-[#A855F7] bg-clip-text text-transparent text-5xl font-extrabold">50K+</h2>
      <p className="mt-4 text-xl font-semibold tracking-wide">
        Active Users
      </p>
    </div>

    <div className="text-center px-6 border-l border-gray-700">
      <h2 className="bg-gradient-to-r from-[#7B61FF] to-[#A855F7] bg-clip-text text-transparent text-5xl font-extrabold">1000+</h2>
      <p className="mt-4 text-xl font-semibold tracking-wide">
        Workout Plans
      </p>
    </div>

    <div className="text-center px-6 border-l border-gray-700">
      <h2 className="bg-gradient-to-r from-[#7B61FF] to-[#A855F7] bg-clip-text text-transparent text-5xl font-extrabold">4.9</h2>
      <p className="mt-4 text-xl font-semibold tracking-wide">
        User Rating
      </p>
    </div>

  </div>
</div>

<div className='flex  flex-col align-center justify-center  text-white bg-black pt-40 gap-15'>
<h1  className='text-2xl md:text-4xl lg:text-6xl font-bold font-serif leading-tight text-center '  >Our Features</h1>

<div  className='flex flex-row items-center justify-around gap-4 mt-20  flex-wrap    md:grid-cols-2 lg:grid-cols-4  px-10 pb-10' >
<div  className='flex flex-col items-center justify-center text-center border-1 border-white p-10 rounded-xl'>
  <FontAwesomeIcon
  icon={faDumbbell}
  className="text-white text-4xl  mb-4"
/>
  <h2 className='text-xl pb-2'>Smart Workout </h2>
  <p className='text-base'>Track sets, reps, calories,<br/> and progress.</p>
</div>
<div  className='flex flex-col items-center justify-center text-center border-1 border-white p-10 rounded-xl'>
 <FontAwesomeIcon icon={faCarrot} className="text-white text-4xl  mb-4" />
  <h2 className='text-xl pb-2'>Nutrition Planner </h2>
  <p className='text-base'>Personalized meal calori, <br/>recommend</p>
</div>
<div  className='flex flex-col items-center justify-center text-center border-1 border-white p-10 rounded-xl '>
 <FontAwesomeIcon
  icon={faChartBar}
  className="text-white text-4xl  mb-4"
/>
  <h2 className='text-xl pb-2'>Progress Analytics </h2>
  <p className='text-base'>Visual charts and fitness<br/> reports.</p>
</div>
<div  className='flex flex-col items-center justify-center text-center border-1 border-white p-10 rounded-xl '>
  <FontAwesomeIcon
  icon={faStopwatch}
  className="text-white text-4xl  mb-4"
/>
  <h2 className='text-xl pb-2'>AI Fitness Coach </h2>
  <p className='text-base'>Get personalized worko <br/>suggestions.</p>
</div>

</div>


</div>

<div className='bg-black flex flex-col pl-25 pt-40 text-white pt-10 gap-15'>
  <div className='max-w-4xl grid-cols-1  '>
<h1 className='text-2xl md:text-4xl lg:text-6xl font-bold font-serif leading-tight mb-5 '>About us</h1>
<p className='w-1/2 text-sm  md:text-lg '>Lift house was founded with the intention of providing a motivating environment for athletes of all levels, but we encourage anyone who is pursuing their health and wellness goals to join our supportive community. We wanted to bring something to the table that commercial gyms don’t, a blend of modern amenities with the old school feel.</p>
<a href="" className='text-lg pt-5 text-center flex  '>Learn more
  ➜</a>
</div>

<div className='flex  gap-10 mt-5 flex-col md:flex-row     '>
  <img className='w-94.5 rounded-lg  ' src={exercise1} alt="Exercise 1" />
  <img className='w-100 rounded-lg  ' src={exercise2} alt="Exercise 2" />
  <img className='w-100 rounded-lg  ' src={exercise3} alt="Exercise 3" />
</div>

</div>

<div className='bg-black text-white pt-60 flex items-center justify-center flex-col gap-5'>
  <h1 className='text-2xl md:text-4xl lg:text-6xl font-bold font-serif leading-tight mb-5  '>  Pricing</h1>
  <p>Take a look at few option of our pricing</p>
<div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch pt-20"><div  className='flex flex-col items-center h-full justify-between gap-15 border-1 border-white/50 p-10 rounded-xl '>
  <h2 className='text-md md:text-lg text-center lg:text-xl font-bold font-serif leading-tight mb-5  '>Standard <br /> Membership</h2>
  <div className='flex flex-col  items-center  justify-center'>
  <h1 className='text-2xl md:text-3xl lg:text-4xl p-4 font-bold'>$50.00</h1>
  <p className='text-center text-white/50'>/month<br/>+25$ signup</p>
  </div  >
  <button className='bg-gradient-to-r from-[#7B61FF] to-[#A855F7] text-white px-18 py-2 rounded ml-2'>select</button>
</div>
<div  className='flex flex-col items-center justify-between gap-15 border-1 border-white/50 p-10 rounded-xl h-full '>
  <h2 className='text-md md:text-lg text-center lg:text-xl font-bold font-serif leading-tight mb-5  '>1 day pass</h2>
  <div className='flex flex-col  items-center justify-center'>
  <h1 className='text-2xl md:text-3xl lg:text-4xl p-4 font-bold'>$50.00</h1>
  </div  >
  <button className='bg-gradient-to-r from-[#7B61FF] to-[#A855F7] text-white px-18 py-2 rounded ml-2'>select</button>
</div>
<div  className='h-full flex flex-col items-center justify-between gap-15 border-1 border-white/50 p-10 rounded-xl h-full  '>
  <h2 className='text-md md:text-lg text-center lg:text-xl font-bold font-serif leading-tight mb-5  '>LH power lifhting <br /> Program</h2>
  <div className='flex flex-col  items-center justify-center'>
  <h1 className='text-2xl md:text-3xl lg:text-4xl p-4 font-bold'>$50.00</h1>
  <p className='text-center text-white/50'>/month<br/>+25$ signup</p>
  </div  >
  <button className='bg-gradient-to-r from-[#7B61FF] to-[#A855F7] text-white px-18 py-2 rounded ml-2'>select</button>
</div>

  </div>

</div>

<div  className='bg-black text-white pt-60 flex items-center justify-center flex-col gap-15 pb-20'>
  <h1  className='text-2xl md:text-4xl lg:text-6xl font-bold font-serif leading-tight mb-5  '>  Reviews</h1>
  <div className="max-w-7xl mx-auto grid grid-cols-1 gap:20 md:grid-cols-3 gap-8">
 {reviews.map((review, index) => (
  
  <div key={index} className="flex  flex-col items-center text-center max-w-sm">
    <div className="flex gap-1 text-[#A855F7] mb-4">
      <FontAwesomeIcon icon={faStar} />
      <FontAwesomeIcon icon={faStar} />
      <FontAwesomeIcon icon={faStar} />
      <FontAwesomeIcon icon={faStar} />
      <FontAwesomeIcon icon={faStar} />
    </div>

    <p className="min-h-[100px]">
      {review.text}
    </p>

    <p className="mt-6">
      <FontAwesomeIcon icon={faGoogle} className="text-[#ff1500]" />
      {" "}
      {review.name}
    </p>
  </div>
))}
</div>

</div>

<div
  style={{ backgroundImage: `url(${back})` }}
  className="w-full h-1/2 bg-cover bg-center flex items-center justify-center"
>
  <div className="h-full w-full bg-black/60 flex flex-col items-center justify-center gap-15 text-white">
    <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold font-serif">
      The best version of your self
    </h1> 

    <button className="bg-gradient-to-r from-[#7B61FF] to-[#A855F7] px-4 py-2 rounded">
      Sign Up Online
    </button>
  </div>
</div>
<div className='bg-black text-white p-30 text-left  '>
  <h1   className="text-2xl pl-4 pb-10 md:text-4xl lg:text-6xl font-bold font-serif">Faq's</h1>
  <div  className='flex flex-col gap-5 ' >
    {
      faqs.map(

        (item,index)=>{
          return(
 <div key={index} className='flex flex-col gap-4  p-5'>
  <h2 className='text-xl font-bold'>{item.question}</h2>
  <p className='text-base'>{item.answer}</p>
  </div>
  )

        }

      )
    }


  </div>


</div>

<div  className='bg-black text-white p-20   '>
  <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold font-serif text-center  pb-25"   >Contact us</h1>

  <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap:20 md:flex-row gap-8">

    {
      contact.map(

        (item,index)=>{
          return(
 <div key={index} className='flex flex-col gap-3   p-5'>

  <h2 className='text-xl font-bold  '>{item.title}</h2>
    <div className="border-b border-[#A855F7] w-1/4 text-[#A855F7]  "></div>
<p className='text-base text-white/80'>{item.text}</p>
  <p className='text-base text-white/80 '  >{item.adress}</p>
  
  </div>
  )

        }

      )
    }


  </div>

<div>

</div>

</div>

<div  >
  < Map/>
</div>
<div className='p-30 pb-10 w-full text-white bg-black border-b-white  '>      

<div className=' px-5 text-white bg-black w-full  items-center flex flex-col  gap-5 pb-7  md:flex-row justify-between   '>
<div className='text-white flex flex-col gap-10   '  >
  <div  className='flex flex-col gap-4 text-center md:text-left    ' >
<img src={logo} alt="Fitness" className='h-20 object-contain' />
<p>Made by Aethles For Aethles</p>
</div>


</div>
 <div  className='flex flex-col gap-5'>
<p className="text-sm text-gray-300 leading-6 text-center md:text-left   ">
  Join our mailing list to receive exclusive updates,
  <br />
  and discounts on your next service!
</p>
<div className='flex flex-col gap-5 md:flex-row ' >
  <input className='border-white/50 border-1 pl-2 rounded-md  ' placeholder='Email' type="text" />
  <button  className='bg-gradient-to-r from-[#7B61FF] to-[#A855F7] text-white px-5 py-2 rounded ml-2' >submit</button>
</div>

 </div>

</div>
<div className='p-5 flex flex-col justify-between border-white/70 border-b-1  md:flex-row items-center gap-3 ' >
  <div className='flex flex-row gap-3 '>
  <FontAwesomeIcon icon={faGoogle} />
  <FontAwesomeIcon icon={faFacebook} />
  <FontAwesomeIcon icon={faInstagram} />
</div>

<div  className='flex flex-row gap-5 text-white/70   '>
<p>privacy</p>
<p>term</p>
<p>cookies</p>


</div>



</div>
<div  className='flex flex-col justify-between w-full pt-5 md:flex-row items-center text-center  ' >
<p>@2024 lift house, All rights reversed</p>
<p>Poweres by CM Digital</p>
</div>

  </div>

      </div>
    </div>
    </>
  )
}

export default App
