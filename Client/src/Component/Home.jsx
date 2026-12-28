import React, { useContext } from 'react'
import Navbar from './shared/Navbar'
import { ListingDataContext } from './context/ListingContext'
import Card from './shared/Card';


const Home = () => {
  let { newdata, loading } = useContext(ListingDataContext);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className='py-7 px-5'>
        {loading ? (
          <div
            className="flex flex-col items-center justify-center min-h-[50vh] gap-3"
            role="status"
            aria-label="Loading listings"
          >
            <div className="w-12 h-12 border-4 border-gray-200 border-t-[#d32646] rounded-full animate-spin"></div>
            <p className="text-gray-600 text-sm font-medium">Loading listings...</p>
          </div>
        ) : (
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
        )}
      </main>
    </div>
    )
}

export default Home