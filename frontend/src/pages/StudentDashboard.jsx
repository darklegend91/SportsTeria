// import React, { useEffect, useState } from "react";
// import EquipmentTable from "../components/common/EquipmentTable";
// import RequestsTable from "../components/common/RequestsTable";
// import { getStudentEquipments } from "../services/equipmentService";
// import { createStudentRequest, getStudentRequests } from "../services/requestService";

// export default function StudentDashboard() {
//   const [equipments, setEquipments] = useState([]);
//   const [requests, setRequests] = useState([]);

//   async function load() {
//     try {
//       const e = await getStudentEquipments();
//       setEquipments(e.data);
//       const r = await getStudentRequests();
//       setRequests(r.data);
//     } catch (err) { console.error(err); }
//   }

//   useEffect(() => { load(); }, []);

//   const handleRequest = async (equipmentId) => {
//     try {
//       await createStudentRequest({ equipmentId, quantityRequested: 1 });
//       await load();
//       alert("Requested");
//     } catch (err) { alert(err?.response?.data?.message ?? "Request failed"); }
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>
//       <section className="mb-8 bg-white p-6 rounded shadow">
//         <h2 className="font-semibold mb-4">Available Equipment</h2>
//         <EquipmentTable equipments={equipments} showActions={true} onRequest={handleRequest} />
//       </section>
//       <section className="bg-white p-6 rounded shadow">
//         <h2 className="font-semibold mb-4">My Requests</h2>
//         <RequestsTable requests={requests} isAdmin={false} />
//       </section>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import EquipmentTable from "../components/common/EquipmentTable";
import RequestsTable from "../components/common/RequestsTable";
import { getStudentEquipments } from "../services/equipmentService";
import { createStudentRequest, getStudentRequests } from "../services/requestService";

export default function StudentDashboard() {
  const [equipments, setEquipments] = useState([]);
  const [requests, setRequests] = useState([]);
  const [quantityMap, setQuantityMap] = useState({}); // track quantity for each equipment

  async function load() {
    try {
      const e = await getStudentEquipments();
      setEquipments(e.data);

      const r = await getStudentRequests();
      setRequests(r.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => { load(); }, []);

  const handleQuantityChange = (equipmentId, value) => {
    setQuantityMap(prev => ({ ...prev, [equipmentId]: value }));
  };

  const handleRequest = async (equipmentId) => {
    try {
      const qty = quantityMap[equipmentId] ? parseInt(quantityMap[equipmentId]) : 1;
      await createStudentRequest({ equipmentId, quantityRequested: qty });
      await load();
      alert("Request submitted successfully!");
    } catch (err) {
      alert(err?.response?.data?.message ?? "Request failed");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>

      {/* Available Equipment */}
      <section className="mb-8 bg-white p-6 rounded shadow">
        <h2 className="font-semibold mb-4">Available Equipment</h2>
        <EquipmentTable
          equipments={equipments}
          showActions={true}
          onRequest={handleRequest}
          quantityMap={quantityMap}
          onQuantityChange={handleQuantityChange}
        />
      </section>

      {/* My Requests */}
      <section className="bg-white p-6 rounded shadow">
        <h2 className="font-semibold mb-4">My Requests</h2>
        <RequestsTable requests={requests} isAdmin={false} />
      </section>
    </div>
  );
}
