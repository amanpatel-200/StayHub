import React, { useContext } from 'react'
import Navbar from './shared/Navbar'
import { ListingDataContext } from './context/ListingContext'
import Card from './shared/Card';


const Home = () => {
  let { newdata } = useContext(ListingDataContext);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className='py-7 px-5'>
        <div className='max-w-[1400px] mx-auto flex items-start justify-center gap-3 flex-wrap'>
          {newdata.map((list) => (
            <Card 
              title={list.title}
              key={list._id} 
              landmark={list.landmark} 
              city={list.city}
              image1={list.image1} 
              image2={list.image2} 
              image3={list.image3} 
              rent={list.rent} 
              id={list._id}
              ratings = {list.ratings}
              isBooked = {list.isBooked}
              host = {list.host}
            />
          ))}
          
        </div>
      </main>
    </div>
    )
}

export default Home