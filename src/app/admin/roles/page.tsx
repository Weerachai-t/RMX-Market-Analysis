const roles = [
  "Admin",
  "Executive",
  "Sales Manager",
  "Plant Manager",
  "Viewer",
];

export default function RolesPage() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Roles
      </h1>

      <div className="grid grid-cols-3 gap-4">
        {roles.map((role) => (
          <div
            key={role}
            className="bg-white p-6 rounded-xl shadow"
          >
            {role}
          </div>
        ))}
      </div>

    </div>
  );
}