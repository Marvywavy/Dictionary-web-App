"use client"
import { DictionaryContext } from '@/Context/DictionaryContext'
import { error } from 'console';
import React, { useContext, useState } from 'react'

const SearchBox: React.FC = () => {
  // ✅ useContext gets the searchWord function from DictionaryContext
  const context = useContext(DictionaryContext);
  if (!context){
    throw new Error ("SearchBar must be used inside dictionary context")
  }

  const { searchWord, loading } = context; //got the 2 from context

  const [query, setQuery] = useState<string>(""); // local input state
  const handleSearch = () => {
    if (query.trim() !== "" && !loading) {
      searchWord(query); //call context function
    }
  };

  return (
    <div className='text-gray-700  dark:text-white mt-11 w-full flex items-center bg-gray-100 pr-10 rounded-[20px]' >
        <input 
            type="text" 
            value={query}
            placeholder="Search for a word..."
            onChange={(e) => setQuery(e.target.value)}
            className='w-[100%] h-[50px] bg-gray-100 outline-none text-gray-700 pl-10 rounded-[20px] ' 
        />
        <button 
                type="button" 
                aria-label="Search" 
                onClick={handleSearch}
                disabled={loading}
                className={`focus:outline-none ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
          <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="lucide lucide-search-icon lucide-search text-gray-700">
              <path d="m21 21-4.34-4.34"/>
              <circle cx="11" cy="11" r="8"/>
          </svg>
        </button>
    </div>
  )
}

export default SearchBox