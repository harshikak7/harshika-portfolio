import React from 'react'
import ProjectGallery from "./ProjectGallery";
import { ArrowUpRight } from "lucide-react";

const ProjectCardd = ({project, index}) => {
  return (
    <div className='bg-[var(--blue)] h-screen py-10 flex justify-around'>
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 px-10 pt-10 lg:px-14 lg:pt-14"></div>
    </div>
  )
}

export default ProjectCardd
