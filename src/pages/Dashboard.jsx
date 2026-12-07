import Card from "../components/Card";
import Header from "../components/Header"
import users from "../data/users";
import Table from "../components/Table";

const Dashboard = () => {
    return(
           <div className="min-h-screen bg-gray-50">
        <Header/>

        <main className="max-w-7xl mx-auto px-5 py-8 ">
            <div className="mb-6">
                <h1 className="text-2xl font-bold">Dashboard Overview</h1>
                <p className="text-gray-600 text-sm mt-1">All registered Users</p>
            </div>


          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <Card
            title="Total Users"
            value="10"
            />

 <Card
            title="Active Users"
            value="5"
            />


 <Card
            title="Inactive Users"
            value="5"
            />

             <Card
            title="Gender Distribution"
            value="55/45"
            />
</div>
 <div className="bg-white rounded-lg shadow-sm border border-gray-100 mt-8 p-5">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                All Users
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                List of all registered users
              </p>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm">
              + Add User
            </button>

          </div>

            <Table users={users} />
        
          

        </div>
        </main>

</div>
    )
}

export default Dashboard;