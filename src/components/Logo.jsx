import React from "react";

export default function Logo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 120"
      className="h-10 w-auto"
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700&display=swap');
          text {
            font-family: 'Poppins', sans-serif;
          }
        `}
      </style>
      <text
        x="0"
        y="80"
        fontSize="60"
        fontWeight="700"
        fill= '#3B82F6'
      >
        MyBlog
      </text>
    </svg>
  );
}
