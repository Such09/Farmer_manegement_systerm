import logo from '../accets/logo.png';
import { User, Search, LayoutDashboard, MessageSquare, Settings, Menu, X, LogOut, Leaf } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';

const Ad_Navbar = () => {
    const [input, setInput] = useState("");
    const [isProfile, setIsProfile] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);

    const navigate = useNavigate();

    const formHandler = async (e) => {
        e.preventDefault();

        if (!input.trim()) return;

        try {
            const response = await axios.get(
                "https://farmer-manegement-systerm.onrender.com/farmer/farmer_data",
                {
                    params: { name: input }
                }
            );

            navigate('/admin_app/farmers', {
                state: response.data.farmer
            });

        } catch (error) {
            console.log("Farmer search error:", error);
        } finally {
            setInput("");
        }
    };

    const logout = async () => {
        try {
            const response = await axios.get(
                "https://farmer-manegement-systerm.onrender.com/farmer/logout_admin",
                { withCredentials: true }
            );

            if (response.status === 200) {
                navigate('/admin');
            }
        } catch (error) {
            console.log("Logout error:", error);
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-green-950 text-white shadow-lg">

            {/* Main Navbar */}
            <div className="max-w-screen-2xl mx-auto px-4 md:px-8">

                <div className="h-20 flex items-center justify-between gap-5">

                    {/* Logo and Brand */}
                    <Link
                        to="/admin_app"
                        className="flex items-center gap-3 shrink-0"
                    >
                        <div className="h-12 w-12 rounded-xl bg-white p-1 shadow-md">
                            <img
                                src={logo}
                                alt="AgriConnect Logo"
                                className="h-full w-full object-contain"
                            />
                        </div>

                        <div>
                            <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                                Agri<span className="text-lime-400">Connect</span>
                            </h1>
                            <p className="text-[10px] md:text-xs text-green-300 tracking-widest uppercase">
                                Admin Panel
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Search */}
                    <form
                        onSubmit={formHandler}
                        className="hidden lg:flex flex-1 max-w-md mx-5"
                    >
                        <div className="flex w-full bg-white rounded-xl overflow-hidden border border-green-800 focus-within:ring-2 focus-within:ring-lime-400 transition">
                            <input
                                type="search"
                                name="name"
                                placeholder="Search farmers..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="w-full px-4 py-3 text-gray-800 outline-none text-sm"
                            />

                            <button
                                type="submit"
                                className="px-5 bg-lime-400 text-green-950 hover:bg-lime-300 transition"
                            >
                                <Search size={20} />
                            </button>
                        </div>
                    </form>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-2">

                        <Link
                            to="/admin_app"
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-green-100 hover:bg-green-800 hover:text-lime-300 transition"
                        >
                            <LayoutDashboard size={18} />
                            Dashboard
                        </Link>

                        <Link
                            to="/admin_app/messages"
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-green-100 hover:bg-green-800 hover:text-lime-300 transition"
                        >
                            <MessageSquare size={18} />
                            Messages
                        </Link>

                        {/* Profile dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsProfile(!isProfile)}
                                className="flex items-center gap-2 ml-2 p-2 rounded-xl bg-green-800 hover:bg-green-700 transition"
                            >
                                <div className="h-9 w-9 flex items-center justify-center bg-lime-400 text-green-950 rounded-full">
                                    <User size={20} />
                                </div>

                                <span className="font-medium text-sm">Admin</span>
                            </button>

                            {isProfile && (
                                <div className="absolute right-0 top-14 w-52 bg-white text-gray-800 rounded-xl shadow-xl border border-gray-100 p-2">

                                    <Link
                                        to="/admin_app/profile"
                                        onClick={() => setIsProfile(false)}
                                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-50 transition"
                                    >
                                        <Settings size={18} />
                                        Profile Settings
                                    </Link>

                                    <button
                                        onClick={logout}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition"
                                    >
                                        <LogOut size={18} />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenu(!mobileMenu)}
                        className="md:hidden p-2 rounded-lg bg-green-800 hover:bg-green-700 transition"
                    >
                        {mobileMenu ? <X size={25} /> : <Menu size={25} />}
                    </button>

                </div>

                {/* Mobile Menu */}
                {mobileMenu && (
                    <div className="md:hidden pb-5 space-y-3">

                        {/* Mobile Search */}
                        <form onSubmit={formHandler} className="flex bg-white rounded-xl overflow-hidden">
                            <input
                                type="search"
                                placeholder="Search farmers..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="w-full px-4 py-3 text-gray-800 outline-none"
                            />

                            <button className="px-4 bg-lime-400 text-green-950">
                                <Search size={20} />
                            </button>
                        </form>

                        <Link
                            to="/admin_app"
                            onClick={() => setMobileMenu(false)}
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-800"
                        >
                            <LayoutDashboard size={20} />
                            Dashboard
                        </Link>

                        <Link
                            to="/admin_app/profile"
                            onClick={() => setMobileMenu(false)}
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-800"
                        >
                            <User size={20} />
                            Profile
                        </Link>

                        <Link
                            to="/admin_app/messages"
                            onClick={() => setMobileMenu(false)}
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-800"
                        >
                            <MessageSquare size={20} />
                            Messages
                        </Link>

                        <button
                            onClick={logout}
                            className="flex items-center gap-3 p-3 w-full rounded-lg text-red-200 hover:bg-red-900/30"
                        >
                            <LogOut size={20} />
                            Logout
                        </button>
                    </div>
                )}

            </div>

            {/* Bottom Accent */}
            <div className="h-1 bg-linear-to-r from-lime-400 via-green-500 to-emerald-700" />

        </header>
    );
};

export default Ad_Navbar;
