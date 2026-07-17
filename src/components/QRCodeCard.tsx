import QRCode from "react-qr-code";

interface Props {
  splitSummary: Record<string, number>;
  upiId: string;
}

function QRCodeCard({ splitSummary, upiId }: Props) {
  if (!upiId.trim()) return null;

  const friends = Object.keys(splitSummary);

  if (friends.length === 0) return null;

  const sharePayment = async (friend: string, amount: number) => {
    const paymentLink = `upi://pay?pa=${encodeURIComponent(
      upiId,
    )}&pn=${encodeURIComponent(friend)}&am=${amount.toFixed(2)}&cu=INR`;

    const message = `Hi ${friend},

Please pay ₹${amount.toFixed(2)}.

Receiver UPI: ${upiId}

Payment Link:
${paymentLink}

Generated using BillPilot 🚀`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${friend}'s Payment`,
          text: message,
        });

        return;
      } catch {
        // User cancelled sharing
      }
    }

    await navigator.clipboard.writeText(message);

    alert("Payment details copied to clipboard.");
  };

  return (
    <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      {/* Header */}

      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-blue-400">
          Step 6
        </p>

        <h2 className="mt-1 text-3xl font-bold text-white">Payment QR Codes</h2>

        <p className="mt-2 text-slate-400">
          Each friend receives a QR code with their own payable amount.
        </p>
      </div>

      {/* QR Cards */}

      <div className="grid gap-6 md:grid-cols-2">
        {friends.map((friend) => {
          const amount = splitSummary[friend];

          const paymentLink = `upi://pay?pa=${encodeURIComponent(
            upiId,
          )}&pn=${encodeURIComponent(friend)}&am=${amount.toFixed(2)}&cu=INR`;

          return (
            <div
              key={friend}
              className="rounded-xl border border-slate-700 bg-slate-800 p-5"
            >
              {/* Friend */}

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                  {friend.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">{friend}</h3>

                  <p className="text-sm text-slate-400">Amount to Pay</p>
                </div>
              </div>

              {/* Amount */}

              <div className="mt-6 text-center">
                <p className="text-sm text-slate-400">Total</p>

                <h2 className="mt-2 text-4xl font-bold text-green-400">
                  ₹{amount.toFixed(2)}
                </h2>
              </div>

              {/* QR */}

              <div className="mt-6 flex justify-center rounded-xl bg-white p-5">
                <QRCode value={paymentLink} size={180} />
              </div>

              {/* Receiver */}

              <div className="mt-5 rounded-xl bg-slate-900 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Receiver UPI
                </p>

                <p className="mt-2 break-all font-semibold text-white">
                  {upiId}
                </p>
              </div>

              {/* Payment Link */}

              <div className="mt-4 rounded-lg border border-slate-700 bg-slate-900 p-3">
                <p className="text-xs text-slate-400">UPI Payment Link</p>

                <p className="mt-2 break-all text-xs text-slate-300">
                  {paymentLink}
                </p>
              </div>

              {/* Share */}

              <button
                onClick={() => sharePayment(friend, amount)}
                className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Share Payment
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default QRCodeCard;
