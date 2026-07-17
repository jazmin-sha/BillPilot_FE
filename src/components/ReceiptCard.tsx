import { useState } from "react";
import type { Receipt } from "../types/receipt";

interface ReceiptCardProps {
  receipt: Receipt;
  friends: string[];
  toggleFriendAssignment: (itemIndex: number, friend: string) => void;
}

function ReceiptCard({
  receipt,
  friends,
  toggleFriendAssignment,
}: ReceiptCardProps) {
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  return (
    <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      {/* Header */}

      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-blue-400">
            Step 3
          </p>

          <h2 className="mt-1 text-3xl font-bold text-white">
            {receipt.restaurant}
          </h2>

          <p className="mt-2 text-slate-400">
            Assign every item to the friends who shared it.
          </p>
        </div>

        <div className="rounded-xl bg-green-500/10 px-4 py-3 text-center">
          <p className="text-xs uppercase text-green-400">Total Bill</p>

          <p className="text-2xl font-bold text-green-400">
            ₹{receipt.total.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Items */}

      <div className="space-y-4">
        {receipt.items.map((item, index) => {
          const assignedFriends = item.assignedFriends ?? [];

          return (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800"
            >
              <div className="flex items-center justify-between p-5">
                <div>
                  <h3 className="font-semibold text-white">{item.name}</h3>

                  <p className="mt-1 text-sm text-slate-400">
                    Qty : {item.quantity}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold text-white">
                    ₹{item.price.toFixed(2)}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {assignedFriends.length} Assigned
                  </p>
                </div>
              </div>

              {friends.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedItem(expandedItem === index ? null : index)
                    }
                    className="flex w-full items-center justify-between border-t border-slate-700 bg-slate-900 px-5 py-4 transition hover:bg-slate-800"
                  >
                    <span className="font-medium text-blue-400">
                      Assign Friends
                    </span>

                    <span className="text-xl text-slate-400">
                      {expandedItem === index ? "▲" : "▼"}
                    </span>
                  </button>

                  {expandedItem === index && (
                    <div className="space-y-3 border-t border-slate-700 bg-slate-950 p-5">
                      {friends.map((friend) => {
                        const checked = assignedFriends.includes(friend);

                        return (
                          <label
                            key={friend}
                            className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-700 bg-slate-900 p-3 transition hover:border-blue-500"
                          >
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                                {friend.charAt(0).toUpperCase()}
                              </div>

                              <span className="font-medium text-white">
                                {friend}
                              </span>
                            </div>

                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleFriendAssignment(index, friend)
                              }
                              className="h-5 w-5 accent-blue-600"
                            />
                          </label>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary */}

      <div className="mt-8 rounded-xl border border-slate-700 bg-slate-800 p-5">
        <h3 className="mb-4 text-lg font-semibold text-white">
          Receipt Summary
        </h3>

        <div className="space-y-3">
          {/* DEBUG */}
          <div className="flex justify-between text-yellow-400">
            <span>Items Total</span>

            <span>
              ₹
              {receipt.items
                .reduce((sum, item) => sum + item.price, 0)
                .toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between text-slate-300">
            <span>Items</span>

            <span>{receipt.items.length}</span>
          </div>

          <div className="flex justify-between text-slate-300">
            <span>Service Charge</span>

            <span>₹{receipt.serviceCharge.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-slate-300">
            <span>GST</span>

            <span>₹{(receipt.cgst + receipt.sgst).toFixed(2)}</span>
          </div>

          <hr className="border-slate-700" />

          <div className="flex justify-between text-xl font-bold text-green-400">
            <span>Total</span>

            <span>₹{receipt.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {friends.length === 0 && (
        <div className="mt-6 rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-5">
          <p className="text-yellow-300">
            ⚠️ Add friends before assigning items.
          </p>
        </div>
      )}
    </div>
  );
}

export default ReceiptCard;
