import React from 'react'
import { PiMagnifyingGlass } from "react-icons/pi";
import { MdKeyboardArrowDown } from "react-icons/md";
import { HiOutlineChevronUpDown } from "react-icons/hi2";
import { TiArrowUp,TiArrowDown } from "react-icons/ti";
import { HiDotsVertical } from "react-icons/hi";
import { TfiAngleLeft,TfiAngleRight } from "react-icons/tfi";
import { FiEye } from "react-icons/fi";
import { FiEdit2 } from "react-icons/fi";
import { BsActivity } from "react-icons/bs";
import { FiDelete } from "react-icons/fi";





export default function Center() {
  return (
    <>
      <div className="ml-69 mr-6 border border-gray-300 mt-1 h-129 rounded-sm ">
        <div className=' w-full h-107 overflow-x-scroll'>
          
        <div className="h-13  flex items-center  border-b border-gray-300">
          <div>
            <div className="flex items-center border border-gray-300 rounded-md p-2 w-46 space-x-3 ml-5 ">
              <PiMagnifyingGlass className="text" />
              <input
                type="text"
                placeholder="Search anything here..."
                className="text-xs w-full outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-center border border-gray-300 rounded-md p-2 w-26 ml-4 space-x-2 text-xs text-gray-500">
            <button>Buyer Name</button>
            <span>
              <MdKeyboardArrowDown />
            </span>
          </div>

          <div className="flex items-center justify-center border border-gray-300 rounded-md p-2 w-20 ml-4 space-x-2 text-xs text-gray-500">
            <button>Brand</button>
            <span>
              <MdKeyboardArrowDown />
            </span>
          </div>

          <div className="flex items-center justify-center border border-gray-300 rounded-md p-2 w-20 ml-4 space-x-2 text-xs text-gray-500">
            <button>Dept</button>
            <span>
              <MdKeyboardArrowDown />
            </span>
          </div>

          <div className="flex items-center justify-center border border-gray-300 rounded-md p-2 w-31 ml-4 space-x-2 text-xs text-gray-500">
            <button>Meeting Type</button>
            <span>
              <MdKeyboardArrowDown />
            </span>
          </div>

          <div className="flex items-center justify-center border border-gray-300 rounded-md p-2 w-28 ml-4 space-x-2 text-xs text-gray-500">
            <button>Participants</button>
            <span>
              <MdKeyboardArrowDown />
            </span>
          </div>

          <div className="flex items-center justify-center border border-gray-300 rounded-md p-2 w-32 ml-4 space-x-2 text-xs text-gray-500">
            <button>Meeting Date</button>
            <span>
              <MdKeyboardArrowDown />
            </span>
          </div>

          <div className="flex items-center justify-center border border-gray-300 rounded-md p-2 w-22 ml-4 space-x-2 text-xs text-gray-500">
            <button>Status</button>
            <span>
              <MdKeyboardArrowDown />
            </span>
          </div>
        </div>

         <div className="flex items-center h-7 font-bold  text-sm text-gray-500 bg-gray-100">

          <div className="flex items-center ml-3 text-wrap w-38  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">Dare & Time</span>
            <span className="text-sm ml-1">
              <HiOutlineChevronUpDown />
            </span>
          </div>

          <div className="flex items-center ml-5">
            <span>Status</span>
            <span className="text-sm ml-1">
              <HiOutlineChevronUpDown />
            </span>
          </div>

          <div className="flex items-center ml-18">
            <span>Type</span>
            <span className="text-sm ml-2 mt-1 bg-red-200 rounded-xs text-purple-500 h-4">
              <TiArrowUp />
            </span>
          </div>

          <div className="flex items-center ml-8">
            <span>Buyer Name</span>
            <span className="text-sm ml-2 mt-1 bg-red-200 rounded-xs text-purple-500 h-4">
              <TiArrowDown />
            </span>
          </div>

          <div className="flex items-center  ml-17">
            <span>Brand</span>
            <span className="text-sm ml-2 mt-1 bg-red-200 rounded-xs text-purple-500 h-4">
              <TiArrowDown />
            </span>
          </div>

          <div className="flex items-center ml-10">
            <span>Dpt.</span>
            <span className="text-sm ml-2 mt-1 bg-red-200 rounded-xs text-purple-500 h-4">
              <TiArrowDown />
            </span>
          </div>

          <div className="flex items-center  ml-10">
            <span>Title</span>
            <span className="text-sm ml-1">
              <HiOutlineChevronUpDown />
            </span>
          </div>

          <div className="flex items-center  ml-42">
            <span>Meeting Date</span>
            <span className="text-sm ml-1">
              <HiOutlineChevronUpDown />
            </span>
          </div>

           {/* <div className="flex items-center justify    ml-42">
            <span>Participants</span>
            <span className="text-sm ml-1">
              <HiOutlineChevronUpDown />
            </span>
          </div>  */}

           <div className="flex items-center ml-18 ">
            <span>Action</span>
          </div>
        </div>  

         <div className="flex items-center h-9 border border-gray-300 p-2 text-xs ">
          <div className="flex items-center ml-1 font-semibold text-gray-500  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">01 May,2025 at 2pm</span>
          </div>

          <div className="flex items-center bg-green-400 text-white py-1 px-2 rounded-md   ml-9">
            <span>Completed</span>
          </div>

          <div className="flex items-center bg-green-300 text-green-800 py-1 px-2 rounded-md  border border-green-700 ml-14">
            <span>Online</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">
              Mango Private Limited
            </span>
          </div>

          <div className="flex items-center   ml-13">
            <span className="underline font-semibold">Mango</span>
          </div>

          <div className="flex items-center  ml-15">
            <span className="underline font-semibold">Design</span>
          </div>

          <div className="flex items-center   ml-13">
            <span className="underline font-semibold">
              Costing Discussion With Zara
            </span>
          </div>

          <div className="flex items-center   ml-15">
            <span>01 May,2025 at 2pm</span>
          </div>

           {/* <div className=" ml-5 w-50 border ">
            <div className='flex  items-center'>
            <span className='h-7 w-7   flex items-center justify-center rounded-full mt-3 bg-green-500 text-white'>M</span>
            <span className='text-gray-500 font-semibold ml-8'>Mohd Saleem +2</span>
            </div>
            <p className='text-gray-500 text-xs ml-8'>Buyer, Sales</p>
          </div>  */}

           <div className="flex items-center    ml-22 peer cursor-pointer">
            <span> <HiDotsVertical />  </span>            
          </div>
            <div className='bg-white h-45 w-40 absolute mt-27 ml-[65%] flex items-center justify-center cursor-pointer invisible peer-hover:visible z-20'>
              <div className='m-2 h-full w-full'>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mt-2'>
                    <span className='text-lg ml-2'><FiEye/></span>
                    <span className='text-lg'>View</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><FiEdit2/></span>
                    <span className='text-lg'>Edit</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><BsActivity/></span>
                    <span className='text-lg'>Activity Log</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mb-2'>
                    <span className='text-lg ml-2'><FiDelete/></span>
                    <span className='text-lg'>Delete</span>
                </div>

              </div>
            </div>

        </div>  

        <div className="flex items-center h-9 border border-gray-300 p-2 text-xs ">
          <div className="flex items-center ml-1 font-semibold text-gray-500  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">02 May,2025 at 3pm</span>
          </div>

          <div className="flex items-center bg-yellow-400 text-white py-1 px-2 rounded-md   ml-9">
            <span>Upcoming</span>
          </div>

          <div className="flex items-center bg-gray-300 text-gray-600 py-1 px-2 rounded-md  border border-gray-700 ml-15">
            <span>Offline</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">Cherry Innovations</span>
          </div>

          <div className="flex items-center   ml-18">
            <span className="underline font-semibold">Cherry</span>
          </div>

          <div className="flex items-center  ml-16">
            <span className="underline font-semibold">Development</span>
          </div>

          <div className="flex items-center   ml-4">
            <span className="underline font-semibold">UI/UX Review</span>
          </div>

          <div className="flex items-center ml-35">
            <span>02 May,2025 at 3pm</span>
          </div>

          <div className="flex items-center    ml-22 peer cursor-pointer">
            <span>
              <HiDotsVertical />
            </span>
          </div>
          <div className='bg-white h-45 w-40 absolute mt-27 ml-[65%] flex items-center justify-center cursor-pointer invisible peer-hover:visible z-20'>
              <div className='m-2 h-full w-full'>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mt-2'>
                    <span className='text-lg ml-2'><FiEye/></span>
                    <span className='text-lg'>View</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><FiEdit2/></span>
                    <span className='text-lg'>Edit</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><BsActivity/></span>
                    <span className='text-lg'>Activity Log</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mb-2'>
                    <span className='text-lg ml-2'><FiDelete/></span>
                    <span className='text-lg'>Delete</span>
                </div>

              </div>
          </div>
        </div>

        <div className="flex items-center h-9 border border-gray-300 p-2 text-xs ">
          <div className="flex items-center ml-1 font-semibold text-gray-500  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">03 May,2025 at 10am</span>
          </div>

          <div className="flex items-center bg-blue-400 text-white py-1 px-2 rounded-md   ml-8">
            <span>Follow-up (3)</span>
          </div>

          <div className="flex items-center bg-gray-300 text-gray-600 py-1 px-2 rounded-md  border border-gray-700 ml-11">
            <span>Offline</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">Pineapple Inc.</span>
          </div>

          <div className="flex items-center   ml-25">
            <span className="underline font-semibold">Pineapple</span>
          </div>

          <div className="flex items-center  ml-12">
            <span className="underline font-semibold">Marketing</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">Campaign Strategy</span>
          </div>

          <div className="flex items-center   ml-28">
            <span>03 May,2025 at 10am</span>
          </div>

          <div className="flex items-center ml-20 peer cursor-pointer">
            <span>
              <HiDotsVertical />
            </span>
          </div>
          <div className='bg-white h-45 w-40 absolute mt-27 ml-[65%] flex items-center justify-center cursor-pointer invisible peer-hover:visible z-20'>
              <div className='m-2 h-full w-full'>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mt-2'>
                    <span className='text-lg ml-2'><FiEye/></span>
                    <span className='text-lg'>View</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><FiEdit2/></span>
                    <span className='text-lg'>Edit</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><BsActivity/></span>
                    <span className='text-lg'>Activity Log</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mb-2'>
                    <span className='text-lg ml-2'><FiDelete/></span>
                    <span className='text-lg'>Delete</span>
                </div>

              </div>
            </div>
        </div>

        <div className="flex items-center h-9 border border-gray-300 p-2 text-xs ">
          <div className="flex items-center ml-1 font-semibold text-gray-500  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">04 May,2025 at 1pm</span>
          </div>

          <div className="flex items-center bg-blue-700 text-white py-1 px-2 rounded-md   ml-9">
            <span>Re-scheduled</span>
          </div>

          <div className="flex items-center bg-gray-300 text-gray-600 py-1 px-2 rounded-md  border border-gray-700 ml-11">
            <span>Offline</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">Peach Corp.</span>
          </div>

          <div className="flex items-center   ml-28">
            <span className="underline font-semibold">Peach</span>
          </div>

          <div className="flex items-center  ml-17">
            <span className="underline font-semibold">Finance</span>
          </div>

          <div className="flex items-center   ml-12">
            <span className="underline font-semibold">Budget Review</span>
          </div>

          <div className="flex items-center   ml-34">
            <span>04 May,2025 at 1pm</span>
          </div>

          <div className="flex items-center   ml-21 peer cursor-pointer">
            <span>
              <HiDotsVertical />
            </span>
          </div>
          <div className='bg-white h-45 w-40 absolute mt-27 ml-[65%] flex items-center justify-center cursor-pointer invisible peer-hover:visible z-20'>
              <div className='m-2 h-full w-full'>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mt-2'>
                    <span className='text-lg ml-2'><FiEye/></span>
                    <span className='text-lg'>View</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><FiEdit2/></span>
                    <span className='text-lg'>Edit</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><BsActivity/></span>
                    <span className='text-lg'>Activity Log</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mb-2'>
                    <span className='text-lg ml-2'><FiDelete/></span>
                    <span className='text-lg'>Delete</span>
                </div>

              </div>
            </div>
        </div>

        <div className="flex items-center h-9 border border-gray-300 p-2 text-xs ">
          <div className="flex items-center ml-1 font-semibold text-gray-500  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">05 May,2025 at 4pm</span>
          </div>

          <div className="flex items-center bg-red-600 text-white py-1 px-2 rounded-md   ml-9">
            <span>Overdue</span>
          </div>

          <div className="flex items-center bg-green-400 text-white py-1 px-2 rounded-md  border border-green-700 ml-17">
            <span>Online</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">Banana Solutions</span>
          </div>

          <div className="flex items-center   ml-20">
            <span className="underline font-semibold">Banana</span>
          </div>

          <div className="flex items-center  ml-15">
            <span className="underline font-semibold">Product</span>
          </div>

          <div className="flex items-center   ml-12">
            <span className="underline font-semibold">
              Feature Prioritization
            </span>
          </div>

          <div className="flex items-center   ml-26">
            <span>05 May,2025 at 4pm</span>
          </div>

          <div className="flex items-center    ml-21 peer cursor-pointer">
            <span>
              <HiDotsVertical />
            </span>
          </div>
          <div className='bg-white h-45 w-40 absolute mt-27 ml-[65%] flex items-center justify-center cursor-pointer invisible peer-hover:visible z-20'>
              <div className='m-2 h-full w-full'>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mt-2'>
                    <span className='text-lg ml-2'><FiEye/></span>
                    <span className='text-lg'>View</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><FiEdit2/></span>
                    <span className='text-lg'>Edit</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><BsActivity/></span>
                    <span className='text-lg'>Activity Log</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mb-2'>
                    <span className='text-lg ml-2'><FiDelete/></span>
                    <span className='text-lg'>Delete</span>
                </div>

              </div>
            </div>
        </div>

        <div className="flex items-center h-9 border border-gray-300 p-2 text-xs ">
          <div className="flex items-center ml-1 font-semibold text-gray-500  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">06 May,2025 at 8am</span>
          </div>

          <div className="flex items-center bg-orange-400 text-white py-1 px-2 rounded-md   ml-9">
            <span>In Progress (1/3)</span>
          </div>

          <div className="flex items-center bg-green-400 text-white py-1 px-2 rounded-md  border border-green-700 ml-7">
            <span>Online</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">Coconut Group</span>
          </div>

          <div className="flex items-center   ml-23">
            <span className="underline font-semibold">Coconut</span>
          </div>

          <div className="flex items-center  ml-13">
            <span className="underline font-semibold">Support</span>
          </div>

          <div className="flex items-center   ml-12">
            <span className="underline font-semibold">Customer Feedback</span>
          </div>

          <div className="flex items-center   ml-28">
            <span>06 May,2025 at 8pm</span>
          </div>

          <div className="flex items-center    ml-21 peer cursor-pointer">
            <span>
              <HiDotsVertical />
            </span>
          </div>
          <div className='bg-white h-45 w-40 absolute mt-27 ml-[65%] flex items-center justify-center cursor-pointer invisible peer-hover:visible z-20'>
              <div className='m-2 h-full w-full'>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mt-2'>
                    <span className='text-lg ml-2'><FiEye/></span>
                    <span className='text-lg'>View</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><FiEdit2/></span>
                    <span className='text-lg'>Edit</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><BsActivity/></span>
                    <span className='text-lg'>Activity Log</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mb-2'>
                    <span className='text-lg ml-2'><FiDelete/></span>
                    <span className='text-lg'>Delete</span>
                </div>

              </div>
            </div>
        </div>

        <div className="flex items-center h-9 border border-gray-300 p-2 text-xs ">
          <div className="flex items-center ml-1 font-semibold text-gray-500  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">07 May,2025 at 4pm</span>
          </div>

          <div className="flex items-center bg-black text-white py-1 px-2 rounded-md   ml-9">
            <span>Ongoing</span>
          </div>

          <div className="flex items-center bg-green-400 text-white py-1 px-2 rounded-md  border border-green-700 ml-17">
            <span>Online</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">Lemon Technologies</span>
          </div>

          <div className="flex items-center   ml-16">
            <span className="underline font-semibold">Lemon</span>
          </div>

          <div className="flex items-center  ml-15">
            <span className="underline font-semibold">Sales</span>
          </div>

          <div className="flex items-center   ml-16">
            <span className="underline font-semibold">Sales Strategy</span>
          </div>

          <div className="flex items-center   ml-36">
            <span>07 May,2025 at 4pm</span>
          </div>

          <div className="flex items-center    ml-21 peer cursor-pointer">
            <span>
              <HiDotsVertical />
            </span>
          </div>
          <div className='bg-white h-45 w-40 absolute mt-27 ml-[65%] flex items-center justify-center cursor-pointer invisible peer-hover:visible z-20'>
              <div className='m-2 h-full w-full'>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mt-2'>
                    <span className='text-lg ml-2'><FiEye/></span>
                    <span className='text-lg'>View</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><FiEdit2/></span>
                    <span className='text-lg'>Edit</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><BsActivity/></span>
                    <span className='text-lg'>Activity Log</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mb-2'>
                    <span className='text-lg ml-2'><FiDelete/></span>
                    <span className='text-lg'>Delete</span>
                </div>

              </div>
            </div>
        </div>

        <div className="flex items-center h-9 border border-gray-300 p-2 text-xs ">
          <div className="flex items-center ml-1 font-semibold text-gray-500  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">08 May,2025 at 9am</span>
          </div>

          <div className="flex items-center bg-gray-500 text-white py-1 px-2 rounded-md   ml-9">
            <span>Draft</span>
          </div>

          <div className="flex items-center bg-gray-300 text-gray-600 py-1 px-2 rounded-md  border border-gray-700 ml-22">
            <span>Offline</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">Kiwi Systems</span>
          </div>

          <div className="flex items-center   ml-27">
            <span className="underline font-semibold">Kiwi</span>
          </div>

          <div className="flex items-center  ml-18">
            <span className="underline font-semibold">HR</span>
          </div>

          <div className="flex items-center   ml-19">
            <span className="underline font-semibold">Employee Engagement</span>
          </div>

          <div className="flex items-center   ml-23">
            <span>08 May,2025 at 9am</span>
          </div>

          <div className="flex items-center    ml-22 peer cursor-pointer">
            <span>
              <HiDotsVertical />
            </span>
          </div>
          <div className='bg-white h-45 w-40 absolute mt-27 ml-[65%] flex items-center justify-center cursor-pointer invisible peer-hover:visible z-20'>
              <div className='m-2 h-full w-full'>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mt-2'>
                    <span className='text-lg ml-2'><FiEye/></span>
                    <span className='text-lg'>View</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><FiEdit2/></span>
                    <span className='text-lg'>Edit</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><BsActivity/></span>
                    <span className='text-lg'>Activity Log</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mb-2'>
                    <span className='text-lg ml-2'><FiDelete/></span>
                    <span className='text-lg'>Delete</span>
                </div>

              </div>
            </div>
        </div>

         <div className="flex items-center h-9 border border-gray-300 p-2 text-xs ">
          <div className="flex items-center ml-1 font-semibold text-gray-500  ">
            <input type="checkbox" className="h-4 w-4" />
            <span className="ml-3">09 May,2025 at 5pm</span>
          </div>

          <div className="flex items-center bg-red-300 text-red-600 py-1 px-2 rounded-md   ml-9">
            <span>Archived</span>
          </div>

          <div className="flex items-center bg-gray-300 text-gray-600 py-1 px-2 rounded-md  border border-gray-700 ml-17">
            <span>Offline</span>
          </div>

          <div className="flex items-center   ml-8">
            <span className="underline font-semibold">Orange Enterprises</span>
          </div>

          <div className="flex items-center   ml-18 ">
            <span className="underline font-semibold">Orange</span>
          </div>

          <div className="flex items-center  ml-14">
            <span className="underline font-semibold">Legal</span>
          </div>

          <div className="flex items-center   ml-16">
            <span className="underline font-semibold">Contract Review</span>
          </div>

          <div className="flex items-center   ml-32">
            <span>09 May,2025 at 5pm</span>
          </div>

          <div className="flex items-center    ml-22 peer cursor-pointer">
            <span>
              <HiDotsVertical />
            </span>
          </div>
          <div className='bg-white h-45 w-40 absolute mt-25 ml-[65%] flex items-center justify-center cursor-pointer invisible peer-hover:visible z-20'>
              <div className='m-2 h-full w-full'>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mt-2'>
                    <span className='text-lg ml-2'><FiEye/></span>
                    <span className='text-lg'>View</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><FiEdit2/></span>
                    <span className='text-lg'>Edit</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center'>
                    <span className='text-lg ml-2'><BsActivity/></span>
                    <span className='text-lg'>Activity Log</span>
                </div>

                <div className=' space-x-3 h-10 font-semibold text-gray-600 hover:bg-gray-100 flex items-center mb-2'>
                    <span className='text-lg ml-2'><FiDelete/></span>
                    <span className='text-lg'>Delete</span>
                </div>

              </div>
            </div>
        </div> 

        </div>

        <div className="flex items-center text-gray-400 h-7  p-2 text-xs w-44 mt-12">
          <p className="font-semibold">Items Per Page</p>
          <div className="border border-gray-400 h-5 w-11 rounded-sm ml-4 flex items-center justify-between font-semibold">
            <p className="ml-1">50</p>
            <span className="mr-1">
              <MdKeyboardArrowDown />
            </span>
          </div>
        </div>

        <div className="flex items-center  text-gray-400 h-7  p-2 text-xs w-148 mt-[-2.5%] ml-172 ">
          <p className='font-semibold'>1-50 of 100</p>
          <div className="flex items-center  text-gray-500 w-120 cursor-pointer text-sm ml-5 ">
            <div className='justify-center flex items-center space-x-3'>
              <TfiAngleLeft className=" w-8 h-7 p-1  border border-gray-300 rounded-sm" />
              <span className='bg-purple-400 w-8 h-7 rounded-sm flex items-center justify-center'>1</span>
              <span className='bg-gray-200 w-8 h-7 rounded-sm flex items-center justify-center'>2</span>
              <span className=' w-8 h-7 rounded-sm flex items-center justify-center'>3</span>
              <span className=' w-8 h-7 rounded-sm flex items-center justify-center'>4</span>
              <span className=' w-8 h-7 rounded-sm flex items-center justify-center'>...</span>
              <span className=' w-8 h-7 rounded-sm flex items-center justify-center'>10</span>
              <span className=' w-8 h-7 rounded-sm flex items-center justify-center'>11</span>
              <span className=' w-8 h-7 rounded-sm flex items-center justify-center'>12</span>
              <TfiAngleRight className=" w-8 h-7 p-1  border border-gray-300 rounded-sm" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

