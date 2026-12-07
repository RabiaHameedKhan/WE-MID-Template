
import { LayoutDashboard, User2 } from "lucide-react";


const Header=()=>{
    return(
        <header className="bg-blue-900 px-4 sm:px-8 py-4 shadow-sm flex justify-between items-center text-white">

            <div className="flex items-center gap-4">
                <div>
                    <LayoutDashboard size={32}/>
                </div>
                <div>
                    <h1 className="text-xl font-bold">UserHub</h1>
                    <p className="text-gray-300 text-sm">User Management System</p>
                </div>
            </div>

            <div>
                <User2 size={35}/>
                <p>Profile</p>
            </div>
   
    

        </header>





    )
}

export default Header;