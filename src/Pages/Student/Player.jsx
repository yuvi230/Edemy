import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../Context/AppContext'
import { useParams } from 'react-router-dom'
import { assets } from '../../assets/assets'
import humanizeDuration from 'humanize-duration'
import YouTube from 'react-youtube'
import Footer from '../../components/Student/Footer'

const Player = () => {

  const { enrolledCourses, calculateChapterTime }=useContext(AppContext)
  const { courseId } = useParams();
  const [coursedata, setCoursedata] = useState(null)
  const [openCourses, setOpenCourses] = useState({})
  const [playerData,SetPlayerData] = useState(null)
  
  const getCourseData = () => {
    enrolledCourses.map((course) => {
      if (course._id === courseId) {
        setCoursedata(course)
      }
    })
  }

  useEffect(() => {
    getCourseData()
  })

  const ToogleHandler = (index) => {
    setOpenCourses((prev) => (
      { ...prev, [index]: !prev[index] }
    ))
  }

  return (
    <>
      <div className='p-4 sm:p-10 flex flex-col-reverse md:grid md:grid-cols-2 gap-10 md:px-36'>
        <div className='text-gray-800'>
          <h2 className='text-xl font-semibold'>Course Structure</h2>

          <div className='pt-5'>
            { coursedata&&coursedata.courseContent.map((chapter, index) => {
              return (
                <div key={index} className='border border-gray-300 bg-white mb-2 rounded'>
                  <div onClick={() => ToogleHandler(index)} className='flex items-center justify-between px-4 py-3 cursor-pointer select-none'>
                    <div className='flex items-center gap-2'>
                      <img className={`transform transition-transform ${openCourses[index] ? 'rotate-180' : ' '}`} src={assets.down_arrow_icon} alt="" />
                      <p className='text-[14px] font-Outfit font-medium'>{chapter.chapterTitle}</p>
                    </div>
                    <p className='text-[12px] font-Outfit font-medium'>{chapter.chapterContent.length} lectures - {calculateChapterTime(chapter)}</p>
                  </div>
                  <div className={`overflow-hidden transition-all duration-300 ${openCourses[index] ? 'max-h-96' : 'max-h-0'} `}>
                    <ul className='list-disc md:pl-10 pl-4 pr-4 py-2 text-gray-600 border-t border-gray-300'>
                      {chapter.chapterContent.map((lecture, index) => {
                        return (
                          <li key={index} className='flex items-start gap-2 py-1'>
                            <img src={lecture.isCompleted ? assets.blue_tick_icon : assets.play_icon} alt="" className='w-4 h-4 mt-1' />
                            <div className='flex items-center justify-between w-full text-gray-800 text-[14px] font-Outfit'>
                              <p>{lecture.lectureTitle}</p>
                              <div className='flex gap-2'>
                                {lecture.lectureUrl && <p onClick={() => {
                                  SetPlayerData({
                                    ...lecture,chapter:index+1
                                  })
                                }} className='text-blue-600 cursor-pointer'>Watch</p>}
                                <p>{humanizeDuration(lecture.lectureDuration * 60 * 1000, { units: ["h", "m"] })}</p>
                              </div>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <div className='md:mt-10'>
          {playerData ? (
            <div>
              <YouTube videoId={playerData.lectureUrl.split('/').pop()} iframeClassName="w-full aspect-video" />
              <div className='flex justify-between items-center mt-1'>
                <p>
                  {playerData.chapter}.{playerData.lecture} {playerData.lectureTitle}
                </p>
                <button className='text-blue-600'>Mark Complete</button>
              </div>
          </div>
          ) : (
              <img src={coursedata? coursedata.courseThumbnail : ' '} alt="" />
          )}
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Player