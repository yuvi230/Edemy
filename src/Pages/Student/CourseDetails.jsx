import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../../Context/AppContext';
import Loading from '../../components/Student/Loading'
import { assets } from '../../assets/assets';
import humanizeDuration from 'humanize-duration';
import Footer from '../../components/Student/Footer';
import YouTube from 'react-youtube';

const CourseDetails = () => {

  const { id } = useParams();

  const [coursedata, setCoursedata] = useState(null)
  const [openCourses, setOpenCourses] = useState({})
  const [isAlreadlyEnrolled, setIsAlreadyEnrolled] = useState(false)
  const [playerData,SetPlayerData] = useState(null)
  
  const { allCourses, calculatingRating, calculateChapterTime, calculateCourseTime, calculateNoofLectures ,currency } = useContext(AppContext)

  useEffect(() => {
    const fetchCourseData = async () => {
      const findCourse = allCourses.find(course => course._id === id)
      setCoursedata(findCourse);
    }
    fetchCourseData()
  }, [allCourses, id])
  
  const ToogleHandler = (index) => {
    setOpenCourses((prev) => (
      {...prev,[index]:!prev[index]}
    ))
  }

  return coursedata ? (
    <>
    <div className='flex md:flex-row flex-col-reverse gap-10 relative  items-start justify-between md:px-36 px-8 md:pt-30 pt-20 text-left'>
     
      <div className='absolute top-0 left-0 w-full h-[500px] z-1 bg-gradient-to-b from-cyan-100/70'></div>
        <div className='max-w-xl z-10 -mt-10 text-gray-500'>
        <h2 className='text-[40px] font-Outfit tracking-tight font-semibold text-gray-800'>{coursedata.courseTitle}</h2>
        <p className='pt-4 text-[15px] font-Outfit tracking-tight ' dangerouslySetInnerHTML={{__html:coursedata.courseDescription.slice(0,230)}}></p>
        <div className='flex items-center space-x-2 pt-3 pb-1'>
                  <p>{calculatingRating(coursedata)}</p>
                  <div className='flex'>
                    {[...Array(5)].map((_, index) => (
                      <img
                        key={index}
                        src={index < Math.floor(calculatingRating(coursedata)) ? assets.star : assets.star_blank}
                        alt=""
                        className='w-3.5 h-3.5'
                      />
                    ))}
                  </div> 
            <p className='text-blue-500 font-Outfit'>({coursedata.courseRatings.length}{coursedata.courseRatings.length > 1 ? 'ratings' : 'rating'}) </p>
            
            <p className='text-gray-500 font-Outfit'>
              {coursedata.enrolledStudents.length} {coursedata.enrolledStudents.length > 1 ? 'students' : 'student'}
            </p>
          </div>
          <p>Course by <span className='text-blue-600 underline font-Outfit tracking-tight'>Edemy</span></p>

          <div className='pt-8 text-gray-800 '>
            <h2 className='text-xl font-Outfit font-semibold'>Course Structure</h2>
            <div className='pt-5'>
              {coursedata.courseContent.map((chapter, index) => {
                return (
                <div key={index} className='border border-gray-300 bg-white mb-2 rounded'>
                  <div onClick={()=>ToogleHandler(index)} className='flex items-center justify-between px-4 py-3 cursor-pointer select-none'>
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
                            <img src={assets.play_icon} alt="" className='w-4 h-4 mt-1' />
                            <div className='flex items-center justify-between w-full text-gray-800 text-[14px] font-Outfit'>
                              <p>{lecture.lectureTitle}</p>
                              <div className='flex gap-2'>
                                  {lecture.isPreviewFree && <p onClick={() => {
                                    SetPlayerData({
                                      videoId:lecture.lectureUrl.split('/').pop()
                                    })
                                }} className='text-blue-600 cursor-pointer'>Preview</p>}
                                <p>{humanizeDuration(lecture.lectureDuration *60*1000 , {units:["h","m"]}) }</p>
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
          <div className='py-20 text-sm'>
            <h3 className='text-xl font-semibold font-Outfit text-gray-800'>
              Course Description
            </h3>
            <p className='pt-3 text-[15px] font-Outfit tracking-tight ' dangerouslySetInnerHTML={{ __html: coursedata.courseDescription }}></p>
          </div>
        </div>


        <div className='max-w-[420px] -mt-10 rounded-[10px] z-10 overflow-hidden bg-white min-w-[300px] shadow-black/20 shadow-lg'>
          {
            playerData ?
              <YouTube videoId={playerData.videoId} opts={{ playerVars: { autoplay: 1 } }} iframeClassName='w-full aspect-video' />
              :
              <img src={coursedata.courseThumbnail} alt="" />
          }
          <div className='p-5'>
            <div className='flex items-center gap-2'>
              <img className='w-3.5' src={assets.time_left_clock_icon} alt="" />
              <p className='text-red-500'><span className=' font-Outfit'>5 days</span> left at this price!</p>
            </div>
            <div className='flex items-center gap-3 pt-2'>
              <p className='text-[36px] font-semibold font-Outfit text-gray-800'>{currency}{(coursedata.coursePrice - coursedata.discount * coursedata.coursePrice / 100).toFixed(2)}</p>
              <p className='text-gray-500 text-[18px] line-through'>{currency}{coursedata.coursePrice}</p>
              <p className='text-gray-500 text-[14px]'>{coursedata.discount}% off</p>
            </div>
            <div className='flex items-center gap-4 pt-2 text-gray-500 text-[18px]'>
              <div className='flex items-center gap-1'>
                <img src={assets.star} alt="" />
                <p>{calculatingRating(coursedata)}</p>
              </div>
              <div className='h-4 w-px bg-gray-500/40'></div>
              <div className='flex items-center gap-1'>
                <img src={assets.time_clock_icon} alt="" />
                <p>{calculateCourseTime(coursedata)}</p>
              </div>
              <div className='h-4 w-px bg-gray-500/40'></div>
              <div className='flex items-center gap-1'>
                <img src={assets.lesson_icon} alt="" />
                <p>{calculateNoofLectures(coursedata)} lessons</p>
              </div>
            </div>
            <button className='mt-4 w-full py-3 rounded bg-blue-600 text-white font-semibold font-Outfit'>{isAlreadlyEnrolled ? 'Already Enrolled' : 'Enroll Now'}</button>
            <div className='pt-6'>
              <p className='text-[24px] text-gray-800 font-semibold font-Outfit'>What's in the Course ?</p>
              <ul className='ml-4 pt-2 text-gray-500 list-disc text-[14px]'>
                <li>Lifetime access with free updates</li>
                <li>Step-by-step, hands-on project guidance.</li>
                <li>Downloadable resources and source code.</li>
                <li>Quizzes to test your knowledge.</li>
                <li>Certificate of completion.</li>
              </ul>
            </div>
          </div>
        </div>
        
      </div>
      <Footer />
    </>
  ) : <Loading/>
}

export default CourseDetails