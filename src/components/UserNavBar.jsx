import { Link } from "react-router-dom";

const UserNavBar = () => {
    return (
        <nav className="bg-linear-gradient-to-bl from-amber-500 to-amber-600 h-20">
            <ol className="flex items-center justify-evenly h-20">
                <li className="bg-amber-500 px-4 py-2 rounded-2xl"><Link to="/home">Home</Link></li>
                <li className="bg-amber-500 px-4 py-2 rounded-2xl"><Link to="/products">Products</Link></li>
                <li className="bg-amber-500 px-4 py-2 rounded-2xl"><Link to="/cart">Cart</Link></li>
                <li className="bg-amber-500 px-4 py-2 rounded-2xl"><Link to="/about">About</Link></li>
                <li className="bg-amber-500 px-4 py-2 rounded-2xl"><Link to="/profile">Profile</Link></li>
                <li className="bg-amber-500 px-4 py-2 rounded-2xl"><Link to="/login">LogOut</Link></li>
            </ol>
        </nav>
    )
}

export default UserNavBar