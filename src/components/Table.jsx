function Table({ users }) {
  const headers = ["ID", "Name", "Email", "Phone", "Gender", "Status"];

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      
      <table className="w-full text-sm text-left">
        
        
        <thead className="bg-gray-100 text-xs uppercase text-gray-600">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-4 py-3 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className=" text-gray-700">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-gray-500">{user.id}</td>
              <td className="px-4 py-3 font-medium text-gray-900">{user.name}</td>
              <td className="px-4 py-3">{user.email}</td>
              <td className="px-4 py-3">{user.phone}</td>
              <td className="px-4 py-3">{user.gender}</td>
              <td className="px-4 py-3">{user.status}</td>
              
                  
               
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;