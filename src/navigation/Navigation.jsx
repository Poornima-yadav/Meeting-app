import React from 'react'
import { FiMenu } from "react-icons/fi";
import { PiMagnifyingGlass } from "react-icons/pi";
import logo from '../store/logo.png' // Adjust the path as necessary
import pace from'../store/pace.jpg' // Adjust the path as necessary;
import { LuMessageSquare } from "react-icons/lu";
import { FiBell } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { SlCalender } from "react-icons/sl";
import { LuUser } from "react-icons/lu";
import { CiSettings } from "react-icons/ci";
import { MdOutlineLogout } from "react-icons/md";



export default function Navigation() {
  return (
    <>
      <div className="flex items-center border border-gray-300 shadow-md fixed top-0 w-full bg-white z-10">
        <div className="h-13 w-30 ml-5 mt-3">
          <img src={logo} alt="" srcset="" />
        </div>
        <div className=" flex items-center ml-44">
          <FiMenu className="text-2xl" />
          <div className="flex items-center border border-gray-300 rounded-md p-2 w-95 bg-blue-50 space-x-3 ml-14">
            <PiMagnifyingGlass className="text" />
            <input
              type="text"
              placeholder="Search anything here..."
              className="text-sm w-full outline-none"
            />
          </div>
        </div>
        <div className="flex items-center  space-x-10 ml-96">

          <div>
            <LuMessageSquare className="text-2xl cursor-pointer peer" />

            <div className=" w-83 h-110 absolute mt-1 ml-[-8%] bg-white invisible peer-hover:visible z-20">

              <div className="border border-gray-300 m-2 h-12 flex items-center justify-between">
                <span className="font-bold ml-2 text-lg">Chat</span>
                <span className="mr-2 text-sm border border-green-600 font-semibold text-green-600 bg-green-200 w-13 h-7 rounded-sm flex justify-center items-center">
                  5 New
                </span>
              </div>

              <div className='mt-[-2.7%] cursor-pointer'>
                <div className="border border-gray-300 m-2 h-18 flex items-center justify-between">
                  <div className='ml-1'>
                    <img src={pace} alt="" className='h-10 w-10 '/>
                  </div>
                  <div className=' ml-2 mr-1 h-10 w-60 flex flex-col justify-center '>
                    <span className='font-semibold text-gray-600 text-sm'>New Message</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>You have a new message from [user_name]</span>
                    <span className='text-xs  mt-[-1%] text-gray-500 font-semibold'>10 mins ago</span>
                  </div>
                  <div className='mr-1'><MdClose /></div>
                </div>
              </div>

              <div className='mt-[-2.7%] cursor-pointer'>
                <div className="border border-gray-300 m-2 h-18 flex items-center justify-between">
                  <div className='ml-1'>
                    <img src={pace} alt="" className='h-10 w-10 '/>
                  </div>
                  <div className=' ml-2 mr-1 h-10 w-60 flex flex-col justify-center'>
                    <span className='font-semibold text-gray-600 text-sm'>New Message</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>You have a new message from [user_name]</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>10 mins ago</span>
                  </div>
                  <div className='mr-1'><MdClose /></div>
                </div>
              </div>

              <div className='mt-[-2.7%] cursor-pointer'>
                <div className="border border-gray-300 m-2 h-18 flex items-center justify-between">
                  <div className='ml-1'>
                    <img src={pace} alt="" className='h-10 w-10 '/>
                  </div>
                  <div className=' ml-2 mr-1 h-10 w-60 flex flex-col justify-center'>
                    <span className='font-semibold text-gray-600 text-sm'>New Message</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>You have a new message from [user_name]</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>10 mins ago</span>
                  </div>
                  <div className='mr-1'><MdClose /></div>
                </div>
              </div>

              <div className='mt-[-2.7%] cursor-pointer'>
                <div className="border border-gray-300 m-2 h-18 flex items-center justify-between">
                  <div className='ml-1'>
                    <img src={pace} alt="" className='h-10 w-10 '/>
                  </div>
                  <div className=' ml-2 mr-1 h-10 w-60 flex flex-col justify-center'>
                    <span className='font-semibold text-gray-600 text-sm'>New Message</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>You have a new message from [user_name]</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>10 mins ago</span>
                  </div>
                  <div className='mr-1'><MdClose /></div>
                </div>
              </div>

              <div>
                <div className='mt-5 cursor-pointer'>
                <div className="border border-gray-300 m-2 h-16 flex items-center justify-between">                  
                  <div className='bg-purple-600 h-9 w-full m-2 flex items-center justify-center rounded-md'>
                    <span className='text-white font-semibold'>View All</span>
                  </div>
                </div>
              </div>
              </div>

            </div>

          </div>


          <div>
            <FiBell className="text-2xl cursor-pointer peer" />

               <div className=" w-83 h-110 absolute mt-1 ml-[-8%] bg-white invisible peer-hover:visible z-20">

              <div className="border border-gray-300 m-2 h-12 flex items-center justify-between">
                <span className="font-bold ml-2 text-lg">Notification</span>
                <span className="mr-2 text-sm border border-green-600 font-semibold text-green-600 bg-green-200 w-13 h-7 rounded-sm flex justify-center items-center">
                  5 New
                </span>
              </div>

              <div className='mt-[-3%] cursor-pointer'>
                <div className="border border-gray-300 m-2 h-18 flex items-center justify-between">
                  <div className='ml-1'>
                    <img src={pace} alt="" className='h-10 w-10 '/>
                  </div>
                  <div className=' ml-3 mr-1 h-10 w-60 flex flex-col justify-center '>
                    <span className='font-semibold text-gray-600 text-sm'>Task completed</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>[user_name] marked as completed</span>
                    <span className='text-xs  mt-[-1%] text-gray-500 font-semibold'>10 mins ago</span>
                  </div>
                  <div className='mr-1'><MdClose /></div>
                </div>
              </div>

              <div className='mt-[-2.6%] cursor-pointer'>
                <div className="border border-gray-300 m-2 h-18 flex items-center justify-between">
                  <div className='ml-1'>
                    <p className='bg-gray-600 h-10 w-10 flex items-center justify-center rounded-full text-white'><SlCalender /></p>
                  </div>
                  <div className=' ml-3 mr-1 h-10 w-60 flex flex-col justify-center'>
                    <span className='font-semibold text-gray-600  text-sm'>Meeting Created</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>New meeting [user_name] is created for</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>[date_time]</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>5 mins ago</span>
                  </div>
                  <div className='mr-1'><MdClose /></div>
                </div>
              </div>

              <div className='mt-[-2.7%] cursor-pointer'>
                <div className="border border-gray-300 m-2 h-18 flex items-center justify-between">
                  <div className='ml-1'>
                    <p className='bg-gray-600 h-10 w-10 flex items-center justify-center rounded-full text-white'><SlCalender /></p>
                  </div>
                  <div className=' ml-3 mr-1 h-10 w-60 flex flex-col justify-center'>
                    <span className='font-semibold text-gray-600 text-sm'>Action Item Added</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>[action_item_name] is added on meeting</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>[meeting_title]</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>22 May 2025</span>
                  </div>
                  <div className='mr-1'><MdClose /></div>
                </div>
              </div>

              <div className='mt-[-2.6%] cursor-pointer'>
                <div className="border border-gray-300 m-2 h-18 flex items-center justify-between">
                  <div className='ml-1'>
                    <img src={pace} alt="" className='h-10 w-10 '/>
                  </div>
                  <div className=' ml-3 mr-1 h-10 w-60 flex flex-col justify-center'>
                    <span className='font-semibold text-gray-600 text-sm'>Task assigned</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>[task_name] has been assigned to [user_name]</span>
                    <span className='text-xs mt-[-1%] text-gray-500 font-semibold'>2 hours ago</span>
                  </div>
                  <div className='mr-1'><MdClose /></div>
                </div>
              </div>

              <div>
                <div className='mt-5 cursor-pointer'>
                <div className="border border-gray-300 m-2 h-16 flex items-center justify-between">                  
                  <div className='bg-purple-600 h-9 w-full m-2 flex items-center justify-center rounded-md'>
                    <span className='text-white font-semibold'>View All</span>
                  </div>
                </div>
              </div>
              </div>

            </div>


          </div>


          <div className="flex items-center cursor-pointer hover:bg-gray-200 p-2 rounded-md peer">
            <img src={pace} alt="" srcset="" className="h-8 w-8 rounded-full" />
            <span className="text-sm ml-2">Mohd Saleem</span>
          </div>

          <div className=' cursor-pointer text-gray-600 mt-66 ml-24 h-50 w-60 absolute  bg-white invisible peer-hover:visible z-20'>
            <div className='m-2 border border-gray-300'>
            <div className='flex items-center   h-13 bg-gray-100'>
                <LuUser className='ml-3 text-xl'/>
                <span className='font-semibold text-lg ml-3'>Profile</span>
            </div>

            <div className='flex items-center border-t border-gray-300  h-13'>
                <CiSettings className='ml-3 text-xl'/>
                <span className='font-semibold text-lg ml-3'>Settings</span>
            </div>

            <div className='flex items-center border-t border-gray-300 h-13'>
                <MdOutlineLogout className='ml-3 text-xl'/>
                <span className='font-semibold text-lg ml-3'>Log Out</span>
            </div>
            </div>
          </div>

        </div>
      </div>
      <p className="mt-[-23px] ml-[88%] text-xs">Admin</p>
    </>
  );
}
