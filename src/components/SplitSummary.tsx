interface Props {
  splitSummary: Record<string, number>;
}

function SplitSummary({ splitSummary }: Props) {
  const friends = Object.keys(splitSummary);

  if (friends.length === 0) return null;

  const grandTotal = Object.values(splitSummary).reduce(
    (sum, amount) => sum + amount,
    0,
  );

  return (
    <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      {/* Header */}

      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-blue-400">
            Step 4
          </p>

          <h2 className="mt-1 text-3xl font-bold text-white">Split Summary</h2>

          <p className="mt-2 text-slate-400">
            Live bill calculation based on assigned receipt items.
          </p>
        </div>

        <div className="rounded-xl bg-green-500/10 px-5 py-3 text-center">
          <p className="text-xs uppercase text-green-400">Total Split</p>

          <p className="text-2xl font-bold text-green-400">
            ₹{grandTotal.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Friend Cards */}

      <div className="grid gap-5 md:grid-cols-2">
        {friends.map((friend) => (
          <div
            key={friend}
            className="rounded-xl border border-slate-700 bg-slate-800 p-5 transition hover:border-blue-500"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                {friend.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white">{friend}</h3>

                <p className="text-sm text-slate-400">Amount to Pay</p>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-700 pt-5">
              <p className="text-sm text-slate-400">Total</p>

              <h2 className="mt-2 text-4xl font-bold text-green-400">
                ₹{splitSummary[friend].toFixed(2)}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}

      <div className="mt-8 rounded-xl bg-slate-800 p-5">
        <p className="text-sm text-slate-300">
          ✅ Every time you assign or remove a friend from an item, the amount
          updates automatically.
        </p>

        <p className="mt-2 text-sm text-slate-400">
          Double-check the assignments before generating the payment QR codes.
        </p>
      </div>
    </div>
  );
}

export default SplitSummary;
