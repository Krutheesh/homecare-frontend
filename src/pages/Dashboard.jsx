// import { useEffect, useState } from "react";
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// import { Users, PieChart as PieIcon } from "lucide-react";
// import AllCustomers from "./AllCustomers";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "../firebase/firebase";

// const Dashboard = () => {
//   const [customers, setCustomers] = useState([]);

//   const fetchCustomers = async () => {
//     try {
//       const querySnapshot = await getDocs(collection(db, "customers"));
//       const data = querySnapshot.docs.map(doc => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setCustomers(data);
//     } catch (error) {
//       console.error("Error fetching customers:", error);
//     }
//   };

//   useEffect(() => {
//     fetchCustomers();
//   }, []);

//   // Prepare chart data
//   const chartData = customers.reduce((acc, customer) => {
//     const date = customer.date || "Unknown";
//     const existing = acc.find(item => item.date === date);
//     if (existing) {
//       existing.count += 1;
//     } else {
//       acc.push({ date, count: 1 });
//     }
//     return acc;
//   }, []);

//   return (
//     <div className="p-6 space-y-8">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
//           Dashboard
//         </h1>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         <div className="card bg-base-100 shadow-md border border-gray-200">
//           <div className="card-body flex flex-row items-center gap-4">
//             <Users className="text-primary w-10 h-10" />
//             <div>
//               <p className="text-sm text-gray-500">Total Customers</p>
//               <p className="text-xl font-bold">{customers.length}</p>
//             </div>
//           </div>
//         </div>

//         <div className="card bg-base-100 shadow-md border border-gray-200">
//           <div className="card-body flex flex-row items-center gap-4">
//             <PieIcon className="text-secondary w-10 h-10" />
//             <div>
//               <p className="text-sm text-gray-500">Services Provided</p>
//               <p className="text-xl font-bold">
//                 {
//                   [...new Set(customers.flatMap((c) => c.services || []))].length
//                 }
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Chart */}
//       <div className="card bg-base-100 shadow-md border border-gray-200 p-4">
//         <h2 className="text-lg font-semibold mb-4">Customer Registrations by Date</h2>
//         <ResponsiveContainer width="100%" height={300}>
//           <BarChart data={chartData}>
//             <XAxis dataKey="date" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>

//       {/* All Customers */}
//       <AllCustomers />
//     </div>
//   );
// };

// export default Dashboard;

import React from 'react'

const Dashboard = () => {
  return (
    <div>
      Dashboard Page
    </div>
  )
}

export default Dashboard
