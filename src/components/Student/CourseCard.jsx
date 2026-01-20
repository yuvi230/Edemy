import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../Context/AppContext'
import { Link } from 'react-router-dom'

const CourseCard = ({ course }) => {
  const { currency, calculatingRating } = useContext(AppContext)

  return (
    <Link to={'/course/' + course._id} onClick={() => scrollTo(0, 0)}
      className='border border-gray-500/30 pb-6 overflow-hidden rounded-lg'>
      <img className='w-full' src={course.courseThumbnail} alt="" />
      <div className='p-3 font-Outfit text-left'>
        <h3 className='font-Outfit font-semibold'>{course.courseTitle}</h3>
        <p className='text-gray-500 font-Outfit'>{course.educator.name}</p>
        <div className='flex items-center space-x-2'>
          <p>{calculatingRating(course)}</p>
          <div className='flex'>
            {[...Array(5)].map((_, index) => (
              <img
                key={index}
                src={index < Math.floor(calculatingRating(course)) ? assets.star : assets.star_blank}
                alt=""
                className='w-3.5 h-3.5'
              />
            ))}
          </div>
          <p className='text-gray-500 font-Outfit'>{course.courseRatings?.length || 0}</p>
        </div>
        <p className='font-semibold text-gray-800 font-Outfit'>
          {currency}{(course.coursePrice - course.discount * course.coursePrice / 100).toFixed(2)}
        </p>
      </div>
    </Link>
  )
}

export default CourseCard
