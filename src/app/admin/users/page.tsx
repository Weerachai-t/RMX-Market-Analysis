const users = [
  {
    id: 1,
    name: "Weerachai",
    role: "Admin",
    status: "Active",
  },
];

export default function UsersPage() {
  return (
    <div className="p-6">

      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">
          Users
        </h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add User
        </button>
      </div>

      <table className="w-full bg-white rounded-xl overflow-hidden">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-4">Name</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="p-4">{user.name}</td>
              <td>{user.role}</td>
              <td>{user.status}</td>
              <td>
                <button>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}