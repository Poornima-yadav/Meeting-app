import React from 'react'
import logo from '../store/logo.png' // Adjust the path as necessary
import { RiHome5Line } from "react-icons/ri";
import { GrTask } from "react-icons/gr";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { CgTwilio } from "react-icons/cg";
import { PiReceiptLight } from "react-icons/pi";
import { BiReceipt } from "react-icons/bi";
import { RiBox3Line } from "react-icons/ri";
import { TbRotate3D } from "react-icons/tb";
import { FaUserTie } from "react-icons/fa6";
import { HiOutlineUser } from "react-icons/hi2";
import { CiShop } from "react-icons/ci";
import { TbTruckDelivery } from "react-icons/tb";
import { TbHeartRateMonitor } from "react-icons/tb";
import { TfiReceipt } from "react-icons/tfi";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { BsDatabase } from "react-icons/bs";
import { TbSettings2 } from "react-icons/tb";
import { FiChevronRight } from "react-icons/fi";




export default function Logo_Menu() {
  return (
    <div className=' mt-22 fixed bg-white shadow-r shadow-xl h-full'>

      <div className=" ml-5 text-gray-600 w-60 cursor-pointer text-md">
        <div className='gap-1.5 flex flex-col'>
          <div className="flex items-center hover:text-blue-500 space-x-3 mt-5">
            <RiHome5Line className='text-md'/>
            <span>Dashboard</span>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <GrTask className='text-md'/>
            <span>Tasks</span>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <MdOutlineCalendarMonth className='text-md'/>
            <span>Buyer Meeting</span>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <HiOutlineCurrencyDollar className='text-md'/>
            <span>Quick Costing</span>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <HiOutlineCurrencyDollar className='text-md'/>
            <span>Pre Order Costing</span>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <CgTwilio className='text-md'/>
            <span>Style Library</span>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <BiReceipt className='text-md'/>
            <span>Requisitions</span>
            <FiChevronRight className='text-md ml-24'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <PiReceiptLight className='text-md'/>
            <span>Buyer Purchase</span>
            <FiChevronRight className='text-md ml-18'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <RiBox3Line className='text-md'/>
            <span>Inventory</span>
            <FiChevronRight className='text-md ml-28'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <TbRotate3D className='text-md'/>
            <span>Sample Development</span>
            <FiChevronRight className='text-md ml-7'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <TbRotate3D className='text-md'/>
            <span>Production</span>
            <FiChevronRight className='text-md ml-25'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <FaUserTie className='text-md'/>
            <span>Master Admin</span>
            <FiChevronRight className='text-md ml-20'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <HiOutlineUser className='text-md'/>
            <span>Users</span>
            <FiChevronRight className='text-md ml-35'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <HiOutlineUser className='text-md'/>
            <span>Suppliers</span>
            <FiChevronRight className='text-md ml-29'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <CiShop className='text-md'/>
            <span>Showroom</span>
            <FiChevronRight className='text-md ml-26'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <TbTruckDelivery className='text-md'/>
            <span>Shipment</span>
            <FiChevronRight className='text-md ml-28'/>
          </div>
          <div className="flex items-center over:text-blue-500 space-x-3">
            <TbHeartRateMonitor className='text-md'/>
            <span>KPI's</span>
            <FiChevronRight className='text-md ml-37'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <TfiReceipt className='text-md'/>
            <span>E-Invoice/E-Way Bill</span>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <HiOutlineDocumentReport className='text-md'/>
            <span>Reports</span>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <BsDatabase className='text-md'/>
            <span>Master Data</span>
            <FiChevronRight className='text-md ml-24'/>
          </div>
          <div className="flex items-center hover:text-blue-500 space-x-3">
            <TbSettings2 className='text-md'/>
            <span>Settings</span>
            <FiChevronRight className='text-md ml-31'/>
          </div>
        </div>
      </div>
    </div>
  );
}

