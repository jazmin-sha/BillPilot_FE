import { useState } from "react";

interface Props {
  friends: string[];
  addFriend: (friend: string) => void;
  removeFriend: (friend: string) => void;
}

function FriendsCard({ friends, addFriend, removeFriend }: Props) {
  const [friendName, setFriendName] = useState("");

  const handleAddFriend = () => {
    const name = friendName.trim();

    if (!name) return;

    const exists = friends.some(
      (friend) => friend.toLowerCase() === name.toLowerCase(),
    );

    if (exists) {
      alert("Friend already added.");
      return;
    }

    addFriend(name);
    setFriendName("");
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      {/* Header */}

      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-blue-400">
            Step 1
          </p>

          <h2 className="mt-1 text-3xl font-bold text-white">Add Friends</h2>

          <p className="mt-2 text-slate-400">
            Add everyone who shared this meal.
          </p>
        </div>

        <div className="rounded-xl bg-blue-500/10 px-5 py-3 text-center">
          <p className="text-xs uppercase tracking-wider text-blue-400">
            Friends
          </p>

          <p className="text-2xl font-bold text-blue-400">{friends.length}</p>
        </div>
      </div>

      {/* Input */}

      <div className="flex gap-3">
        <input
          autoFocus
          value={friendName}
          onChange={(e) => setFriendName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAddFriend();
            }
          }}
          placeholder="Enter friend's name"
          className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-5 py-4 text-white outline-none transition focus:border-blue-500"
        />

        <button
          onClick={handleAddFriend}
          disabled={!friendName.trim()}
          className="rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add
        </button>
      </div>

      {/* Empty */}

      {friends.length === 0 && (
        <div className="mt-8 rounded-xl border border-dashed border-slate-700 py-12 text-center">
          <div className="text-5xl">👥</div>

          <p className="mt-4 text-lg text-slate-300">No friends added yet.</p>

          <p className="mt-2 text-sm text-slate-500">
            Start by adding everyone who shared the bill.
          </p>
        </div>
      )}

      {/* Friends */}

      {friends.length > 0 && (
        <div className="mt-8 grid gap-4">
          {friends.map((friend) => (
            <div
              key={friend}
              className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-800 p-4 transition hover:border-blue-500"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                  {friend.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="font-semibold text-white">{friend}</h3>

                  <p className="text-sm text-slate-400">Ready for bill split</p>
                </div>
              </div>

              <button
                onClick={() => removeFriend(friend)}
                className="rounded-lg bg-red-500/10 px-4 py-2 font-medium text-red-400 transition hover:bg-red-500 hover:text-white"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}

      {friends.length > 0 && (
        <div className="mt-8 rounded-xl bg-slate-800 p-5">
          <p className="text-sm text-slate-300">
            ✅ <span className="font-semibold">{friends.length}</span> friend
            {friends.length > 1 ? "s have" : " has"} been added.
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Next step: Upload the restaurant receipt.
          </p>
        </div>
      )}
    </div>
  );
}

export default FriendsCard;
