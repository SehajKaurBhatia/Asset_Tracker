import { Leaf, MapPin, Coins } from 'lucide-react';
import { FaLeaf, FaSearch, FaBell, FaUser, FaArrowRight, FaUsers } from 'react-icons/fa';
import { MdOutlineMenu } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
// import { Button } from "./ui/button";
// import SideBar from './SideBar';
// import Chart from './charts';
import {useState} from 'react'
import NavBar from '../components/navBar';
const Home = () => {
  // Static data for display
  const impactData = {   
    wasteCollected: 1000,
    wasteRecycled: 500, 
    reportsSubmitted: 16,
    tokensEarned: 1532,
    co2Offset: 254
  };
  const navigate=useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const balance = 1532; // Static balance value

  const toggleDropdown = () => setIsOpen(!isOpen);
  const toggleSidebar = () => setShowSidebar(!showSidebar);

  return (
    <div className="h-screen w-full flex flex-col bg-[url('/images/bg2.jpg')] bg-cover bg-center">
      {/* Navbar */}
      <div className='absolute inset-0 bg-gray-700 opacity-30'></div>
      <div className=" absolute inset-0 flex items-center justify-between h-20 px-4 border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
        <NavBar/>
      </div>

      {/* Main Content */}
      <div className=" absolute inset-0 flex flex-grow flex-col gap-10 lg:mt-20 mt-20">
        {/* <SideBar className="z-100" isVisible={showSidebar} /> */}
        <div className="flex flex-grow flex-col  mt-[0px] ml-[60px] w-[540px]">
          <div className="relative w-32 h-32 mb-[40px] z-[-10] lg:ml-0 ml-[-50px]">
            <div className="absolute inset-0 rounded-full bg-green-500 opacity-20 animate-pulse"></div>
            <div className="absolute inset-2 rounded-full bg-green-400 opacity-40 animate-ping"></div>
            <div className="absolute inset-4 rounded-full bg-green-300 opacity-60 animate-spin"></div>
            <div className="absolute inset-6 rounded-full bg-green-200 opacity-80 animate-bounce"></div>
            <Leaf className="absolute inset-0 m-auto h-16 w-16 text-green-600 animate-pulse" />
          </div>
          <h1 className="lg:text-7xl text-4xl font-bold mb-6 text-white tracking-tight">
           Building a  <br/><span className="text-orange-600">Concrete Future</span>
          </h1>
          <p className="lg:text-xl text-xl font-semibold text-white w-full  leading-start  items-center mb-8">
            Turning Challenges into Resources, the Caterpillar Way.
          </p>
          {/* <Button className="lg:ml-0 ml-[-50px] bg-green-600 hover:bg-green-700 text-white text-lg py-6 px-10 rounded-full font-medium transition-all duration-300 ease-in-out transform hover:scale-105">
            Get Started
            <FaArrowRight className="ml-2 h-5 w-5" />
          </Button> */}
       
        <div className='flex justify-start ml-[50px] gap-[70px] '>
          <button onClick={()=>navigate("/dashboard")} className='cursor-pointer text-white bg-orange-500 py-2 px-5 rounded-[5px] '>
            Asset Tracker
          </button>
          <button onClick={()=>navigate("/clientorder")} className='text-white bg-orange-500 py-2 px-5 rounded-[5px] '>Client Site</button>
        </div>
         </div>
        {/* Feature and Impact Sections */}
        <section className="grid md:grid-cols-3 gap-10 mb-10">
          {/* <FeatureCard icon={Leaf} title="Eco-Friendly" description="Contribute to a cleaner environment by reporting and collecting waste." />
          <FeatureCard icon={Coins} title="Earn Rewards" description="Get tokens for your contributions to waste management efforts." />
          <FeatureCard icon={FaUsers} title="Community-Driven" description="Be part of a growing community committed to sustainable practices." /> */}
        </section>
        
        <section className="p-10 rounded-3xl shadow-lg mb-10">
         
          <div className="grid md:grid-cols-2 gap-6">
            {/* <ImpactCard title="Waste Collected" value={${impactData.wasteCollected} kg} icon={Leaf} />
            <ImpactCard title="Waste Recycled" value={${impactData.wasteRecycled} kg} icon={Leaf} />
            <ImpactCard title="Reports Submitted" value={impactData.reportsSubmitted.toString()} icon={MapPin} />
            <ImpactCard title="Tokens Earned" value={impactData.tokensEarned.toString()} icon={Coins} /> */}
          </div>
        </section>
      
      </div>
      <div className='flex justify-center lg:translate-x-0 translate-x-[-30px] items-center w-full'>
        {/* <Chart /> */}
      </div>
    </div>
  );
};

function ImpactCard({ title, value, icon: Icon }) {
  return (
    <div className="p-6 rounded-xl bg-gray-50 border border-gray-100 transition-all duration-300 ease-in-out hover:shadow-md">
      <Icon className="h-10 w-10 text-green-500 mb-4" />
      <p className="text-3xl font-bold mb-2 text-gray-800">{value}</p>
      <p className="text-sm text-gray-600">{title}</p>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ease-in-out flex flex-col items-center text-center">
      <div className="bg-green-100 p-4 rounded-full mb-6">
        <Icon className="h-8 w-8 text-green-600" />
      </div>
      <h3 className="text-xl font-semibold mb-4 text-gray-800">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

export default Home;