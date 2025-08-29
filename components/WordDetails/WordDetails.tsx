"use client"
import { DictionaryContext } from '@/Context/DictionaryContext';
import React, { useContext } from 'react'
import { FaPlay } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";

const WordDetails: React.FC = () => {
  const context = useContext(DictionaryContext);

  if (!context) {
    throw new Error("WordTitle must be used inside DictionaryProvider");
  }

  const {result, loading, word} = context;

  if (loading) return <p className="ml-11 mt-11">Loading...</p>;
  if (!result || result.title === "No Definitions Found") return <p className="ml-11 mt-11">No word searched yet</p>;
  if (result.message) return <p className="ml-11 mt-11">Error: {result.message}</p>;

  // The API returns an array, so we take the first entry
  const wordData = result[0];
  const { meanings, phonetics } = wordData;

  // Get the first phonetic with audio
  const audioPhonetic = phonetics.find((p: any) => p.audio);
  const phoneticText = phonetics.find((p: any) => p.text)?.text || '';

  const playAudio = () => {
    if (audioPhonetic?.audio) {
      const audio = new Audio(audioPhonetic.audio);
      audio.play().catch(err => console.error("Audio playback failed:", err));
    }
  };

  return (
    <div className=' '>
      <div className='text-gray-700 dark:text-white mt-11 flex items-center justify-between mb-5'>
        <div>
          <h1 className='font-[900] text-[30px] capitalize'>{word}</h1>
          <p className='text-[12px] text-purple-500'>{phoneticText}</p>
        </div>
        
        {audioPhonetic?.audio && (
          <button 
            onClick={playAudio}
            className='w-[50px] h-[50px] bg-purple-100 hover:bg-purple-200 flex items-center justify-center rounded-full transition-colors'
            aria-label="Play pronunciation"
          >
            <FaPlay size={20} color="purple" />
          </button>
        )}
      </div>

      {meanings.map((meaning: any, index: number) => (
        <div key={index} className='mb-8'>
          <div className='flex items-center'>
            <p className='text-[16px] font-bold italic'>{meaning.partOfSpeech}</p>
            <hr className='flex-grow border-0 bg-gray-400 h-[0.5px] dark:bg-gray-500 ml-4'/>
          </div>

          <div className='text-gray-500 mt-4'>
            <h2 className='text-[18px] font-semibold text-gray-700 dark:text-gray-300 mb-3'>
              Meaning
            </h2>
            <ul className="ml-5 space-y-2">
              {meaning.definitions.slice(0, 5).map((def: any, defIndex: number) => (
                <li key={defIndex} className='flex items-start'> 
                  <GoDotFill className="text-purple-800 text-sm mt-1 flex-shrink-0" />
                  <span className='ml-2'>{def.definition}</span>
                </li>
              ))}
            </ul>
          </div>

          {meaning.synonyms && meaning.synonyms.length > 0 && (
            <div className='mt-6 flex items-center'>
              <h3 className='text-[16px] font-semibold text-gray-700 dark:text-gray-300 mr-4'>
                Synonyms
              </h3>
              <div className="flex flex-wrap gap-2">
                {meaning.synonyms.slice(0, 5).map((synonym: string, synIndex: number) => (
                  <span key={synIndex} className='text-[14px] text-purple-500 font-medium px-3 py-1 bg-purple-100 rounded-full'>
                    {synonym}
                  </span>
                ))}
              </div>
            </div>
          )}

          {meaning.antonyms && meaning.antonyms.length > 0 && (
            <div className='mt-4 flex items-center'>
              <h3 className='text-[16px] font-semibold text-gray-700 dark:text-gray-300 mr-4'>
                Antonyms
              </h3>
              <div className="flex flex-wrap gap-2">
                {meaning.antonyms.slice(0, 5).map((antonym: string, antIndex: number) => (
                  <span key={antIndex} className='text-[14px] text-red-500 font-medium px-3 py-1 bg-red-100 rounded-full'>
                    {antonym}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {wordData.sourceUrls && wordData.sourceUrls.length > 0 && (
        <div className='mt-8 pt-4 border-t border-gray-300 dark:border-gray-600'>
          <h3 className='text-[14px] text-gray-500 mb-2'>Source</h3>
          <a 
            href={wordData.sourceUrls[0]} 
            target="_blank" 
            rel="noopener noreferrer"
            className='text-[14px] text-gray-700 dark:text-gray-400 underline hover:text-purple-500'
          >
            {wordData.sourceUrls[0]}
          </a>
        </div>
      )}
    </div>
  )
}

export default WordDetails