import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { UserRound } from "lucide-react";

const AllCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "customers"));
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCustomers(data);
    } catch (error) {
      console.error("Error fetching customers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider mb-6">
        All Customer Details
      </h1>

      {loading ? (
        <div className="flex justify-center items-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      ) : customers.length === 0 ? (
        <p className="text-gray-500">No customers found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.map(customer => (
            <div
              key={customer.id}
              className="card bg-base-100 border border-gray-700 shadow-lg rounded-xl p-4"
            >
              <div className="card-body">
                <div className="flex items-center gap-3 mb-2">
                  <UserRound className="text-primary w-6 h-6" />
                  <h2 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-pink-500">
                    {customer.firstName} {customer.lastName}
                  </h2>
                </div>

                <div className="text-sm text-white space-y-1">
                  <p><strong>Email:</strong> {customer.email}</p>
                  <p><strong>Phone:</strong> {customer.phone}</p>
                  <p><strong>Address:</strong> {customer.address}</p>
                  <p><strong>Location:</strong> {customer.location}</p>
                  <p><strong>Date:</strong> {customer.date}</p>
                  <p><strong>Time:</strong> {customer.time}</p>
                </div>

                {customer.services && customer.services.length > 0 && (
                  <div className="mt-2">
                    <p className="font-semibold text-white">Services:</p>
                    <div className="flex flex-wrap gap-2">
                      {customer.services.map((service, idx) => (
                        <span key={idx} className="badge badge-info text-white">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {customer.signatureUrl && (
                  <div className="mt-4">
                    <p className="font-semibold text-white mb-1">Signature:</p>
                    <div className="bg-white p-2 rounded-lg">
                      <img
                        src={customer.signatureUrl}
                        alt="Signature"
                        className="w-full max-h-32 object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllCustomers;
