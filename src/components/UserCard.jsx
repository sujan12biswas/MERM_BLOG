

/**
 * Displays a user row with admin actions.
 */
const UserCard = ({ user, onBan, onUnban }) => {
  return (
    <div className="flex justify-between bg-white p-3 rounded shadow mb-2">
      <div>
        <p className="font-medium">{user.email}</p>
        <p className="text-sm text-gray-500">{user.role}</p>
      </div>

      {user.role !== 'ADMIN' && (
        user.isBanned ? (
          <button
            onClick={() => onUnban(user._id)}
            className="text-green-600"
          >
            Unban
          </button>
        ) : (
          <button
            onClick={() => onBan(user._id)}
            className="text-red-600"
          >
            Ban
          </button>
        )
      )}
    </div>
  );
};

export default UserCard;
