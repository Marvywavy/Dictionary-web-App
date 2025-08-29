import HomePageBody from '@/components/HomePageBody/HomePageBody'
import NavBar from '@/components/NavBar/NavBar'
import SearchBox from '@/components/SearchBox/SearchBox'
import WordDetails from '@/components/WordDetails/WordDetails'
import React from 'react'

const HomePageContent = () => {
  return (
    <div className='lg:w-[50%] w-[100%] mx-auto mt-[50px] p-11 dark:text-white'>
      <NavBar />
      <SearchBox />
      
      <WordDetails />
    </div>
  )
}

export default HomePageContent

//<HomePageBody />