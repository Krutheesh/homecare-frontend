import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  ShipWheelIcon,
  UsersIcon,
  UserPlusIcon,
  UsersRoundIcon,
  LayoutDashboardIcon,
  UserRoundPlus
} from "lucide-react";

const Sidebar = () => {
  const user = useSelector((store) => store.auth.user);
// console.log("Sidebar user:", user);
  return (
    <aside className="w-64 bg-base-200  lg:flex flex-col h-screen sticky top-0">
      {/* Logo */} 
      <div className="h-16  flex items-center justify-center">
        <Link to="/dashboard" className="flex items-center gap-2.5">
          <ShipWheelIcon className="size-9 text-primary" />
          <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
          Homecare
          </span>
        </Link>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-6 py-4 space-y-1">
        {/* <Link to="/dashboard" className="btn btn-ghost justify-start w-full gap-3 px-3 normal-case">
          <LayoutDashboardIcon className="size-5 text-base-content opacity-70" />
          <span>Dashboard</span>
        </Link> */}

        {/* <Link to="/dashboard/add-customer" className="btn btn-ghost justify-start w-full gap-3 px-3 normal-case">
          <UserPlusIcon className="size-5 text-base-content opacity-70" />
          <span>Add Customer</span>
        </Link> */}


        <Link to="/dashboard/add-new-patient" className="btn btn-ghost justify-start w-full gap-3 px-3 normal-case">
          <UserPlusIcon className="size-5 text-base-content opacity-70" />
          <span>Add Patient</span>
        </Link>

        <Link to="/dashboard/all-patients" className="btn btn-ghost justify-start w-full gap-3 px-3 normal-case">
          <UserPlusIcon className="size-5 text-base-content opacity-70" />
          <span>All Patients</span>
        </Link>
        
        <Link to="/dashboard/patients" className="btn btn-ghost justify-start w-full gap-3 px-3 normal-case">
          <UserPlusIcon className="size-5 text-base-content opacity-70" />
          <span>Patients</span>
        </Link>

        <Link to="/dashboard/all-employees" className="btn btn-ghost justify-start w-full gap-3 px-3 normal-case">
          <UsersRoundIcon className="size-5 text-base-content opacity-70" />
          <span>All Employees</span>
        </Link>

        {/* <Link to="/dashboard/all-customers" className="btn btn-ghost justify-start w-full gap-3 px-3 normal-case">
          <UsersIcon className="size-5 text-base-content opacity-70" />
          <span>All Customers</span>
        </Link> */}

        <Link to="/dashboard/add-employee" className="btn btn-ghost justify-start w-full gap-3 px-3 normal-case">
          <UserRoundPlus className="size-5 text-base-content opacity-70" />
          <span>Add Employee</span>
        </Link>
      </nav>

      {/* Profile section */}
      <div className="p-4 border-t mt-auto">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={user?.photoUrl} alt="User Avatar" />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">{user?.fullName}</p>
            <p className="text-xs text-success flex items-center gap-1">
              <span className="size-2 rounded-full bg-success inline-block" />
              Online
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;




