import React, { useContext, useState } from 'react'
import { AppContext } from '../../Context/AppContext'
import { Line } from 'rc-progress'
import Footer from '../../components/Student/Footer'

const MyEnrollments = () => {

  const [progressArray, setProgressArray] = useState([
    { lectureCompleted: 2, totalLectures: 4 },
    { lectureCompleted: 1, totalLectures: 5 },
    { lectureCompleted: 3, totalLectures: 6 },
    { lectureCompleted: 4, totalLectures: 4 },
    { lectureCompleted: 0, totalLectures: 3 },
    { lectureCompleted: 5, totalLectures: 7 },
    { lectureCompleted: 6, totalLectures: 8 },
    { lectureCompleted: 2, totalLectures: 6 },
    { lectureCompleted: 4, totalLectures: 10 },
    { lectureCompleted: 3, totalLectures: 5 },
    { lectureCompleted: 7, totalLectures: 7 },
    { lectureCompleted: 1, totalLectures: 4 },
    { lectureCompleted: 0, totalLectures: 2 },
    { lectureCompleted: 5, totalLectures: 5 },
  ])
  const { enrolledCourses, calculateCourseTime ,navigate } = useContext(AppContext)

  return (
    <>
    <div className='md:px-36 px-8 pt-10'>
      <h1 className='text-2xl font-semibold'>My Enrollments</h1>
      <table className='md:table-auto table-fixed w-full overflow-hidden border mt-10'>
        <thead className='text-gray-900 border-b border-gray-500/20 text-[14px] text-left'>
          <tr>
            <th className='text-semibold px-4 py-3 '>Course</th>
            <th className='text-semibold px-4 py-3 '>Duration</th>
            <th className='text-semibold px-4 py-3 '>Completed</th>
            <th className='text-semibold px-4 py-3 '>Status</th>
          </tr>
          </thead>
          <tbody className='text-gray-700' >
            {enrolledCourses.map((course, index) => (
              <tr key={index} className='border-b border-gray-500/20'>
                <td className='md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3'>
                  <img src={course.courseThumbnail} alt="" className='w-14 sm:w-24 md:w-28' />
                  <div className='flex-1'>
                    <p className='mb-1 max:sm text-[14px]'>{course.courseTitle}</p>
                    <Line strokeWidth={2} percent={progressArray[index] ? (progressArray[index].lectureCompleted*100)/progressArray[index].totalLectures : 0} />
                  </div>
                </td>
                <td className='px-4 py-3 max-sm:hidden'>
                  {calculateCourseTime(course)}
                </td>
                <td className='px-4 py-3 max-sm:hidden'>
                  {progressArray[index] && `${progressArray[index].lectureCompleted} / ${progressArray[index].totalLectures}`}
                </td>
                <td className='px-4 py-3 max-sm:text-right max-sm:hidden'>
                  <button onClick={()=>navigate('/player/'+course._id)} className='px-3 sm:px-5 py-1.5 cursor-pointer sm:py-2 bg-blue-600 max-sm:text-xs text-white'>
                    {progressArray[index] && progressArray[index].lectureCompleted/progressArray[index].totalLectures === 1 ? 'Completed' : 'OnGoing'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
      </table>
      </div>
      <Footer/>
    </>
  )
}

export default MyEnrollments