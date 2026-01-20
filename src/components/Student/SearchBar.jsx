import React from 'react'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const SearchBar = ({data}) => {

  const navigate = useNavigate()
  const [inputValue, setInputValue] = useState(data ? data : ' ')

  const onSearchHandler = (e) => {    
    e.preventDefault()
   navigate('/course-list/' + inputValue)
  }

  return (
    <form onSubmit={onSearchHandler} className='max-w-xl w-full md:h-14 h-12 flex items-center bg-white border border-gray-500/20 rounded'>
      <img src={assets.search_icon} alt="" className='md:w-auto w-10 px-3' />
      <input onChange={(e) => setInputValue(e.target.value)} value={inputValue} className='w-full py-2 px-3  outline-none text-gray-600' type="text" placeholder='Search for Courses'/>
      <button type='submit' className='bg-blue-600 text-white md:py-3 py-2 mx-1 rounded md:px-10 px-7'>
        Search
      </button>
     </form>
  )
}

export default SearchBar