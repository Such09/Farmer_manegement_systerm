// import { useState } from 'react'
// import { User, Search } from 'lucide-react'
// import logo from '../accets/logo.png'
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const Navbar = () => {
//     const navigate = useNavigate();
//     const [isProfileClick, setIsProfileClick] = useState(false);
//     const [input, setInput] = useState("");

//     // Get Fertilizers Info
//     const searchHandler = async (e) => {
//         e.preventDefault();

//         try {            
//             const res = await axios.get(`https://farmer-manegement-systerm.onrender.com/farmer/cropinfo`, { params: {name: input} })
//             // console.log("res: ", res.data.data);

//             if (res.status == 200)
//                 navigate(`/app/search`, { state: { cropData: res.data.data } })

//         } catch (error) {
//             console.log("searchin error is: ", error.response);
//         } finally {
//             setInput("")
//         }
//     }

//     return (
//         <div className='w-full flex flex-col relative'>
//             <div className='w-full h-16 px-4 flex justify-between items-center bg-cyan-900'>
//                 {/* Logo */}
//                 <div className='h-14 w-14 rounded-full'>
//                     <img src={logo} alt=""
//                         className='h-full w-full object-contain rounded-full' />
//                 </div>

//                 <button onClick={() => setIsProfileClick(!isProfileClick)}
//                     className='md:hidden'>
//                     <User size={30} color="#ffffff" strokeWidth={2.0} />
//                 </button>

//                 {/* Website */}
//                 <div className='hidden w-full md:flex justify-end gap-6'>
                   
//                     {/* Search bar */}
//                     <form onSubmit={searchHandler} className='hidden md:flex w-1/2'>
//                         <input type="search" placeholder='search crops....' name='brand'
//                             onChange={(e) => setInput(e.target.value)}
//                             value={input}
//                             className='h-10 w-1/3 px-3 outline-none text-gray-900 font-medium border-blue-100 bg-white rounded-tl-lg rounded-bl-lg' />

//                         <button className='h-10 w-10 flex justify-center items-center bg-amber-400 rounded-tr-lg rounded-br-lg'>
//                             <Search size={24} strokeWidth={2.0} />
//                         </button>
//                     </form>

//                     <Link to={`/app`} className='font-medium text-white text-lg hover:text-amber-200'>Home</Link>

//                     <Link to={`/app/profile`}
//                         className='font-medium text-white text-lg hover:text-amber-200'>Profile</Link>

//                     <Link to={`/app/crop`} className='font-medium text-white text-lg hover:text-amber-200'>Crops</Link>

//                     <Link to={`/app/contact`} className='font-medium text-white text-lg hover:text-amber-200'>Contact</Link>
//                 </div>
//             </div>

//             <div className='flex h-10 w-full px-2 md:px-5 items-center gap-3 md:gap-6 justify-start bg-indigo-950'>
//                 <Link to={`/app/fertilizer`} className='text-white text-sm font-semibold md:text-base md:font-medium hover:text-orange-500'>Fertilizers</Link>
//                 <Link to={`/app/seed`} className='text-white text-sm font-semibold md:text-base md:font-medium hover:text-orange-500'>Seeds</Link>
//                 <Link to={`/app/add_crop`} className='text-white text-sm font-semibold md:text-base md:font-medium hover:text-orange-500'>Add Crop</Link>
//                 <Link to={`/app/scan`} className='hidden md:flex text-white text-sm font-semibold md:text-base md:font-medium hover:text-orange-500'>Scan Crop</Link>
//             </div>

//             {/* Mobile */}
//             {
//                 isProfileClick
//                     ?
//                     <div className='w-full h-fit mt-16 px-5 flex flex-col gap-2 bg-white absolute'>
//                         <Link to={`/app`} onClick={() => setIsProfileClick(!isProfileClick)}
//                             className='font-medium py-1 rounded-lg px-2 hover:bg-green-50'>Home</Link>

//                         <Link to={`/app/profile`} onClick={() => setIsProfileClick(!isProfileClick)}
//                             className='font-medium py-1 rounded-lg px-2 hover:bg-green-50'>Profile</Link>

//                         <Link to={`/app/crop`} onClick={() => setIsProfileClick(!isProfileClick)}
//                             className='font-medium py-1 rounded-lg px-2 hover:bg-green-50'>Crop</Link>

//                         <Link to={`/app/contact`} onClick={() => setIsProfileClick(!isProfileClick)}
//                             className='font-medium py-1 rounded-lg px-2 hover:bg-green-50'>Contact</Link>
        
//                     </div>

//                     : <div className='hidden'></div>
//             }
//         </div>
//     )
// }

// export default Navbar


import { useState } from 'react';
import {
    Search,
    Menu,
    X,
    Home,
    User,
    Sprout,
    MessageCircle,
    FlaskConical,
    Wheat,
    Scan,
    ChevronRight,
    Leaf
} from 'lucide-react';

import logo from '../accets/logo.png';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Navbar = () => {
    const navigate = useNavigate();

    const [mobileMenu, setMobileMenu] = useState(false);
    const [input, setInput] = useState('');

    const searchHandler = async (e) => {
        e.preventDefault();

        if (!input.trim()) return;

        try {
            const res = await axios.get(
                'https://farmer-manegement-systerm.onrender.com/farmer/cropinfo',
                {
                    params: { name: input }
                }
            );

            if (res.status === 200) {
                navigate('/app/search', {
                    state: { cropData: res.data.data }
                });
            }

        } catch (error) {
            console.log('Search error:', error.response || error);
        } finally {
            setInput('');
        }
    };

    const closeMenu = () => setMobileMenu(false);

    const navLinks = [
        { name: 'Home', path: '/app', icon: Home },
        { name: 'Profile', path: '/app/profile', icon: User },
        { name: 'Crops', path: '/app/crop', icon: Sprout },
        { name: 'Contact', path: '/app/contact', icon: MessageCircle }
    ];

    const farmingLinks = [
        { name: 'Fertilizers', path: '/app/fertilizer', icon: FlaskConical },
        { name: 'Seeds', path: '/app/seed', icon: Wheat },
        { name: 'Add Crop', path: '/app/add_crop', icon: Sprout },
        { name: 'Scan Crop', path: '/app/scan', icon: Scan }
    ];

    return (
        <header className="sticky top-0 z-50 w-full bg-white shadow-md">

            {/* Main Navbar */}
            <div className="bg-green-900 text-white">
                <div className="w-full mx-auto px-4 md:px-8">

                    <div className="h-/[76px/] flex items-center justify-between gap-4">

                        {/* Logo */}
                        <Link to="/app" className="flex items-center gap-3 shrink-0">

                            <div className="h-12 w-12 bg-white rounded-xl p-1 shadow-sm">
                                <img src={logo} alt="AgriConnect"
                                    className="h-full w-full object-contain"/>
                            </div>

                            <div>
                                <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                                    Agri<span className="text-lime-300">Connect</span>
                                </h1>

                                <p className="text-xs text-green-200">
                                    Smart Farming, Better Future
                                </p>
                            </div>
                        </Link>

                        {/* Desktop Search */}
                        <form onSubmit={searchHandler}
                            className="hidden md:flex flex-1 max-w-sm mx-4">
                            <div className="flex w-full bg-white rounded-full overflow-hidden border border-green-200 focus-within:ring-2 focus-within:ring-lime-300">

                                <input type="search" placeholder="Search crops..." value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="w-full px-4 py-2.5 text-gray-800 outline-none text-sm" />

                                <button type="submit" className="px-5 bg-lime-400 text-green-950 hover:bg-lime-300 transition">
                                    <Search size={20} />
                                </button>
                            </div>
                        </form>

                        {/* Desktop Links */}
                        <nav className="hidden lg:flex items-center gap-1">

                            {navLinks.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <Link key={item.name} to={item.path}
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm md:text-base font-medium text-green-50 hover:bg-green-800 hover:text-lime-300 transition">
                                        {/* <Icon size={17} /> */}
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Mobile Menu Button */}
                        <button onClick={() => setMobileMenu(!mobileMenu)}
                            className="lg:hidden p-2 rounded-lg bg-green-800 hover:bg-green-700 transition"
                            aria-label="Toggle navigation">
                            {mobileMenu ? <X size={25} /> : <Menu size={25} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Farming Navigation */}
            <div className="bg-green-50 border-b border-green-100">
                <div className="w-full mx-auto px-4 md:px-4">

                    <nav className="h-12 flex items-center gap-2 md:gap-6 overflow-x-auto scrollbar-hide">

                        {farmingLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link key={item.name} to={item.path}
                                    className="flex shrink-0 items-center gap-2 px-3 py-2 rounded-lg text-sm md:text-base font-semibold text-green-800 hover:bg-green-100 hover:text-green-950 transition">
                                    {/* <Icon size={17} /> */}
                                    {item.name}
                                </Link>
                            );
                        })}

                    </nav>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenu && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-green-100">

                    <div className="p-4">

                        {/* Mobile Search */}
                        <form onSubmit={searchHandler} className="flex mb-4">
                            <input type="search" placeholder="Search crops..." value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-l-xl outline-none focus:border-green-600 text-gray-800"/>

                            <button type="submit" 
                                className="px-4 bg-green-700 text-white rounded-r-xl">
                                <Search size={20} />
                            </button>
                        </form>

                        {/* Main Links */}
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">
                            Navigation
                        </p>

                        <div className="grid grid-cols-2 gap-2">

                            {navLinks.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <Link key={item.name} to={item.path} onClick={closeMenu}
                                        className="flex items-center justify-between p-3 rounded-xl bg-green-50 text-green-900 hover:bg-green-100 transition">
                                        <div className="flex items-center gap-2">
                                            <Icon size={18} />
                                            <span className="font-medium">{item.name}</span>
                                        </div>

                                        <ChevronRight size={16} />
                                    </Link>
                                );
                            })}

                        </div>

                        <div className="mt-5 border-t border-gray-100 pt-4">

                            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-3">
                                Farming Services
                            </p>

                            <div className="grid grid-cols-2 gap-2">
                                {farmingLinks.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <Link key={item.name} to={item.path} onClick={closeMenu}
                                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 text-gray-700 transition">
                                            <Icon size={19} className="text-green-700" />
                                            <span className="text-sm font-medium">{item.name}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
