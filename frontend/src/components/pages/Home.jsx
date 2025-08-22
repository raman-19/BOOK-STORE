import React from 'react'
import Hero from '../Home/Hero'
import RecentlyAdded from '../Home/RecentlyAdded'
import BookCard from '../BookCard/BookCard'

const Home = () => {
  return (
    <div className='bg-zinc-900 text-white px-10 py-8'>
      <Hero/>
      <RecentlyAdded/>
      <BookCard/>
    </div>
  )
}

export default Home
