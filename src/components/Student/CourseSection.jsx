import React from 'react'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../../Context/AppContext'
import CourseCard from './CourseCard'

const CourseSection = () => {

  const {allCourses} = useContext(AppContext)

  return (
    <div className='py-16 px-8 md:px-40'>
      <h2 className='font-Outfit font-semibold text-3xl text-black'>
        Learn from the best 
      </h2>
      <p className='mt-2 text-gray-500 font-Outfit text-[15px]'>
        Discover our top rated courses across various categories. From coding and design to business and personal development, our courses are crafted to deliver result .
      </p>

      <div className='grid grid-cols-4 px-4 md:px-0 md:my-16 my-10 gap-4'>
        {allCourses.slice(0, 4).map((course, index) => {
          return (
            <CourseCard key={index} course={course} />
          )
        })}
      </div>


      <Link to={'/course-list'} onClick={() => {
        window.scrollTo(0, 0)
      }} className='text-gray-400 border border-gray-500/30 px-10 py-3'>Show all Courses</Link>
    </div>
  )
}

export default CourseSection