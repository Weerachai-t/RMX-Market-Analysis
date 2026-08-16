export default function PermissionsPage() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Permissions
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">

        <label className="flex gap-3">
          <input type="checkbox" />
          Dashboard View
        </label>

        <label className="flex gap-3">
          <input type="checkbox" />
          Manage Users
        </label>

        <label className="flex gap-3">
          <input type="checkbox" />
          Edit Sales Volume
        </label>

      </div>

    </div>
  );
}
``