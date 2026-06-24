import { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { DoctorContext } from "../context/DontorContext";

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);
  return (
    <div className="min-h-screen print:hidden bg-white dark:bg-gray-900 border-r dark:border-gray-700">
      {aToken && (
        <ul className="text-[#515151] dark:text-gray-300 mt-5">
          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 ${isActive ? "bg-[#F2F3FF] dark:bg-gray-800 border-r-4 border-primary dark:text-primary" : ""
              }`
            }
            to={"/admin-dashboard"}
          >
            <img src={assets.home_icon} alt="" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 ${isActive ? "bg-[#F2F3FF] dark:bg-gray-800 border-r-4 border-primary dark:text-primary" : ""
              }`
            }
            to={"/all-appointments"}
          >
            <img src={assets.appointment_icon} alt="" />
            <p className="hidden md:block">Appointments</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 ${isActive ? "bg-[#F2F3FF] dark:bg-gray-800 border-r-4 border-primary dark:text-primary" : ""
              }`
            }
            to={"/add-doctor"}
          >
            <img src={assets.add_icon} alt="" />
            <p className="hidden md:block">Add Doctor</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 ${isActive ? "bg-[#F2F3FF] dark:bg-gray-800 border-r-4 border-primary dark:text-primary" : ""
              }`
            }
            to={"/doctor-list"}
          >
            <img src={assets.people_icon} alt="" />
            <p className="hidden md:block">Doctor List</p>
          </NavLink>
        </ul>
      )}
      {dToken && (
        <ul className="text-[#515151] dark:text-gray-300 mt-5">
          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 ${isActive ? "bg-[#F2F3FF] dark:bg-gray-800 border-r-4 border-primary dark:text-primary" : ""
              }`
            }
            to={"/doctor-dashboard"}
          >
            <img src={assets.home_icon} alt="" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 ${isActive ? "bg-[#F2F3FF] dark:bg-gray-800 border-r-4 border-primary dark:text-primary" : ""
              }`
            }
            to={"/doctor-appointments"}
          >
            <img src={assets.appointment_icon} alt="" />
            <p className="hidden md:block">Appointments</p>
          </NavLink>

          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 ${isActive ? "bg-[#F2F3FF] dark:bg-gray-800 border-r-4 border-primary dark:text-primary" : ""
              }`
            }
            to={"/doctor-profile"}
          >
            <img src={assets.people_icon} alt="" />
            <p className="hidden md:block">Profile</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 ${isActive ? "bg-[#F2F3FF] dark:bg-gray-800 border-r-4 border-primary dark:text-primary" : ""
              }`
            }
            to={"/doctor-report"}
          >
            <img src={assets.list_icon} alt="" />
            <p className="hidden md:block">Report</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 ${isActive ? "bg-[#F2F3FF] dark:bg-gray-800 border-r-4 border-primary dark:text-primary" : ""
              }`
            }
            to={"/doctor-printlayout"}
          >
            <img src={assets.list_icon} alt="" />
            <p className="hidden md:block">Print Layout</p>
          </NavLink>
        </ul>
      )}
    </div>
  );
};

export default Sidebar;
