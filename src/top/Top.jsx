import React from 'react'
import { CiExport } from "react-icons/ci";
import { CgMathPlus } from "react-icons/cg";
import { TbChevronsRight } from "react-icons/tb";
import Center from './Center';



export default function Top() {
  return (
    <>
        <div className='ml-69 mt-22 mr-6 flex'>
            <div>
                <h3 className='font-bold'>Buyer Meeting List View</h3>
            </div>
            <div className='gap-5 flex text-sm ml-176 mt-0.5'>
                <div >
                    <button className='bg-purple-500 text-white rounded-md px-7 py-1 flex items-center'><CiExport className='mr-2' />Export</button>
                </div>
                <div>
                    <button className='bg-black text-white rounded-md px-7 py-1 flex items-center'><CgMathPlus className='mr-2' />Create New Meeting</button>
                </div>
            </div>
        </div>
        <div className=' mr-6 ml-69'>
             <div className='text-xs flex items-center'>
                <p className='text-purple-500 font-semibold'>Buyer Meeting</p>
                <div>
                 <p className='flex items-center'><TbChevronsRight className='mt-1'/>Buyer Meeting List View</p>
                </div>
            </div> 
        </div>

        <div className='ml-69 mr-6 border border-gray-300 mt-3 h-11 rounded-sm text-sm flex items-center'>
            <div className='flex space-x-2 ml-3 hover:bg-purple-500 rounded-md hover: h-8 w-19 items-center justify-center'>
                <p>All</p>
                <span className='bg-gray-500 text-white rounded-sm w-7 h-5 flex justify-center hover:bg-purple-700'>100</span>
            </div>
            <div className='flex space-x-2 ml-3 hover:bg-purple-500 rounded-md hover: h-8 w-21 items-center justify-center'>
                <p>Draft</p>
                <span className='bg-gray-500 text-white rounded-sm w-7 h-5 flex justify-center hover:bg-purple-700'>50</span>
            </div>
            <div className='flex space-x-2 ml-3 hover:bg-purple-500 rounded-md hover: h-8 w-24 items-center justify-center'>
                <p>Archive</p>
                <span className='bg-gray-500 text-white rounded-sm w-7 h-5 flex justify-center hover:bg-purple-700'>75</span>
            </div>
        </div>
        <Center/>
    </>
  )
}
