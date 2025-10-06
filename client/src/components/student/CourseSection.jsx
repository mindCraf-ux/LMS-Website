import React from 'react'
import { Link } from 'react-router-dom'
import { AppContext} from '../../context/AppContext'
import CourseCard from './CourseCard'
import { useContext } from 'react'

const CourseSection = () => {

  const {allCourses} = useContext(AppContext)
  return (
    <div className='py-14 md:px-40 px-8'>
      <h2 className='text-3xl font-medium text-gray-800'>Learn from the best</h2> 
      <p className='text-sm md:text-base text-gray-500 mt-3'>Explore our top-rated courses across a wide range of categories — from coding and design to business and wellness — all designed to help you thrive and achieve your goals.</p>

{/*display the four course card*/} 
<div className='grid grid-cols-auto px-4 md:my-16 my-10 gap-6'>
  {allCourses.slice(0,4).map((course, index)=> <CourseCard key={index} course={course}/>)}
</div>

      <Link to={'/course-list'} onClick={()=> scrollTo(0,0)} 
      className='text-gray-600 border border-gray-700/30 px-10 py-2 rounded-full hover:bg-purple-500 pt-0 hover:text-black'
      >Show all courses</Link>
    </div>
  )
}

export default CourseSection
