import { useEffect, useState } from "react";

interface Props {
  upiId: string;
  setUpiId: React.Dispatch<React.SetStateAction<string>>;
}

function UpiCard({ upiId, setUpiId }: Props) {
  const [error, setError] = useState("");

  useEffect(() => {
    const value = upiId.trim();

    if (!value) {
      setError("");
      return;
    }

    const upiRegex = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/;

    if (!upiRegex.test(value)) {
      setError("Please enter a valid UPI ID.");
      return;
    }

    setError("");
  }, [upiId]);

  const isValid =
    upiId.trim() !== "" &&
    /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim());

  return (
    <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      {/* Header */}

      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-blue-400">
          Step 5
        </p>

        <h2 className="mt-1 text-3xl font-bold text-white">Receiver UPI</h2>

        <p className="mt-2 text-slate-400">
          Enter the UPI ID of the person who already paid the restaurant bill.
        </p>
      </div>

      {/* Input */}

      <input
        type="text"
        value={upiId}
        onChange={(e) => setUpiId(e.target.value)}
        placeholder="example@oksbi"
        className="w-full rounded-xl border border-slate-700 bg-slate-800 px-5 py-4 text-lg text-white outline-none transition focus:border-blue-500"
      />

      {/* Validation */}

      {error && (
        <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-4">
          <p className="text-sm font-medium text-red-400">{error}</p>
        </div>
      )}

      {!error && isValid && (
        <div className="mt-4 rounded-xl border border-green-500/30 bg-green-500/10 p-4">
          <p className="font-medium text-green-400">✅ Valid UPI ID</p>

          <p className="mt-1 text-sm text-green-300">
            QR codes can now be generated for every friend.
          </p>
        </div>
      )}

      {/* Information */}

      <div className="mt-8 rounded-xl bg-slate-800 p-5">
        <h3 className="font-semibold text-white">How BillPilot works</h3>

        <ul className="mt-4 space-y-2 text-sm text-slate-400">
          <li>• Every QR code points to this UPI ID.</li>
          <li>• Each friend gets a different payable amount.</li>
          <li>• Friends simply scan and pay.</li>
          <li>• Money is transferred directly to this UPI account.</li>
        </ul>
      </div>
    </div>
  );
}

export default UpiCard;
