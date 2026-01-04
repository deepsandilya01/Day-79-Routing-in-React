import React from "react";
import { useParams } from "react-router-dom";

const AnyCourse = () => {
const params = useParams();
  console.log(params.courseId);

  return (
    <div>
      <h1 className="text-3xl underline capitalize font-bold fixed  translate-x-1/2  cursor-pointer">
        {params.courseId} Course Page
      </h1>
    </div>
  );
};

export default AnyCourse;
