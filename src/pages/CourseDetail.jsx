import React from 'react'
import { useParams } from "react-router-dom";


const CourseDetail = () => {
    const params = useParams();
  console.log(params.courseId);
  return (
    <div>
      <h1 className="text-3xl underline font-bold fixed  translate-x-1/2  cursor-pointer">
        {params.courseId} Courses Details Page
      </h1>
    </div>
  )
}

export default CourseDetail
