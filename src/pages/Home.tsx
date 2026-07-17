import UploadReceipt from "../components/UploadReceipt";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <UploadReceipt />
    </div>
  );
}

export default Home;

// import UploadReceipt from "../components/UploadReceipt";

// function Home() {
//   return (
//     <div className="min-h-screen bg-slate-950 text-white">
//       <div className="max-w-6xl mx-auto px-6 py-12">
//         <h1 className="text-5xl font-bold">BillPilot </h1>

//         <p className="mt-4 text-slate-400 text-lg">
//           Scan a restaurant receipt, let AI detect the items, assign them to
//           friends, and split the bill instantly.
//         </p>

//         <button className="mt-10 rounded-xl bg-blue-600 px-6 py-3 text-lg font-semibold hover:bg-blue-700 transition">
//           Upload Receipt
//         </button>
//         <UploadReceipt />
//       </div>
//     </div>
//   );
// }

// export default Home;
// function UploadReceipt() {
//   return (
//     <div className="mt-10 rounded-xl border border-dashed border-slate-700 p-10 text-center">
//       <h2 className="text-2xl font-bold text-white">BillPilot</h2>

//       <p className="mt-3 text-slate-400">
//         UploadReceipt component is under development...
//       </p>
//     </div>
//   );
// }

// export default UploadReceipt;
