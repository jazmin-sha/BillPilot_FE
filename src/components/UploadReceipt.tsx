import { useMemo, useState } from "react";
import api from "../services/api";

import type { Receipt } from "../types/receipt";

import FriendsCard from "./FriendsCard";
import ReceiptCard from "./ReceiptCard";
import SplitSummary from "./SplitSummary";
import UpiCard from "./UpiCard";
import QRCodeCard from "./QRCodeCard";
import LoadingOverlay from "./LoadingOverlay";

function UploadReceipt() {
  const [friends, setFriends] = useState<string[]>([]);

  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const [loading, setLoading] = useState(false);

  const [upiId, setUpiId] = useState("");

  const [error, setError] = useState("");

  const addFriend = (friend: string) => {
    setFriends((prev) => [...prev, friend]);
  };

  const removeFriend = (friend: string) => {
    setFriends((prev) => prev.filter((f) => f !== friend));

    setReceipt((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        items: prev.items.map((item) => ({
          ...item,
          assignedFriends:
            item.assignedFriends?.filter((f) => f !== friend) ?? [],
        })),
      };
    });
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setLoading(true);

    setError("");

    try {
      const formData = new FormData();

      formData.append("receipt", file);

      const response = await api.post("/receipt", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const parsedReceipt: Receipt = JSON.parse(response.data.data);

      parsedReceipt.items = parsedReceipt.items.map((item) => ({
        ...item,
        assignedFriends: [],
      }));

      setReceipt(parsedReceipt);
    } catch (err) {
      console.error(err);

      setError("Failed to process receipt.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFriendAssignment = (itemIndex: number, friend: string) => {
    if (!receipt) return;

    const updatedItems = [...receipt.items];

    const current = updatedItems[itemIndex].assignedFriends ?? [];

    const exists = current.includes(friend);

    updatedItems[itemIndex] = {
      ...updatedItems[itemIndex],
      assignedFriends: exists
        ? current.filter((f) => f !== friend)
        : [...current, friend],
    };

    setReceipt({
      ...receipt,
      items: updatedItems,
    });
  };

  const splitSummary = useMemo(() => {
    const summary: Record<string, number> = {};

    friends.forEach((friend) => {
      summary[friend] = 0;
    });

    if (!receipt) return summary;

    // Step 1: Split food based on selected friends
    receipt.items.forEach((item) => {
      if (!item.assignedFriends?.length) return;

      const share = item.price / item.assignedFriends.length;

      item.assignedFriends.forEach((friend) => {
        summary[friend] += share;
      });
    });

    // Step 2: Split taxes & service charge equally among all friends
    if (friends.length > 0) {
      const extraCharges = receipt.serviceCharge + receipt.cgst + receipt.sgst;

      const extraPerFriend = extraCharges / friends.length;

      friends.forEach((friend) => {
        summary[friend] += extraPerFriend;
      });
    }

    return summary;
  }, [friends, receipt]);
  return (
    <>
      {loading && <LoadingOverlay text="Analyzing receipt..." />}

      <div className="mx-auto max-w-6xl p-6">
        {!receipt && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
            <p className="text-sm uppercase tracking-widest text-blue-400">
              Step 1
            </p>

            <h1 className="mt-2 text-4xl font-bold text-white">
              Upload Your Receipt
            </h1>

            <p className="mt-3 text-slate-400">
              Upload a restaurant receipt and let BillPilot split the bill
              automatically.
            </p>

            <label className="mt-8 flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-slate-700 p-10 transition hover:border-blue-500">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleUpload}
              />

              <span className="text-lg font-medium text-white">
                📄 Click to Upload Receipt
              </span>
            </label>

            {error && (
              <div className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-300">
                {error}
              </div>
            )}
          </div>
        )}
        {receipt && (
          <>
            <FriendsCard
              friends={friends}
              addFriend={addFriend}
              removeFriend={removeFriend}
            />

            <ReceiptCard
              receipt={receipt}
              friends={friends}
              toggleFriendAssignment={toggleFriendAssignment}
            />

            <SplitSummary splitSummary={splitSummary} />

            <UpiCard upiId={upiId} setUpiId={setUpiId} />

            <QRCodeCard splitSummary={splitSummary} upiId={upiId} />
          </>
        )}
      </div>
    </>
  );
}

export default UploadReceipt;
