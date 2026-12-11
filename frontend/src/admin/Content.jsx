import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserPlus,
  Database,
  LogOut,
  Users,
  Sprout,
  FlaskConical,
  Wheat,
  ArrowUpRight,
  Plus,
  Menu,
  X
} from "lucide-react";

const Content = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [totalFarmers, setTotalFarmers] = useState(0);
  const [totalFertilizer, setTotalFertilizer] = useState(0);
  const [totalSeed, setTotalSeed] = useState(0);
  const [totalCrop, setTotalCrop] = useState(0);

  const [registerInput, setRegisterInput] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleTab = (tab) => {
    setActiveTab(tab);
    setMobileMenu(false);
  };

  const handleInput = (e) => {
    const { name, value } = e.target;

    setRegisterInput((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const registerAdmin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://farmer-manegement-systerm.onrender.com/farmer/resister_admin",
        registerInput
      );

      alert(response.data.message || "Admin registered successfully!");
      setRegisterInput({ name: "", email: "", password: "" });

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  const logout = async () => {
    try {
      const response = await axios.get(
        "https://farmer-manegement-systerm.onrender.com/farmer/logout_admin",
        { withCredentials: true }
      );

      if (response.status === 200) {
        navigate("/admin");
      }
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  const stats = [
    {
      title: "Total Farmers",
      value: totalFarmers,
      icon: Users,
      color: "bg-blue-100 text-blue-700"
    },
    {
      title: "Total Crops",
      value: totalCrop,
      icon: Sprout,
      color: "bg-green-100 text-green-700"
    },
    {
      title: "Fertilizers",
      value: totalFertilizer,
      icon: FlaskConical,
      color: "bg-orange-100 text-orange-700"
    },
    {
      title: "Seeds",
      value: totalSeed,
      icon: Wheat,
      color: "bg-yellow-100 text-yellow-700"
    }
  ];

  const menuItems = [
    { name: "Dashboard", id: "dashboard", icon: LayoutDashboard },
    { name: "Create New Admin", id: "admin", icon: UserPlus },
    { name: "Add Data", id: "data", icon: Database }
  ];

  const totalFarmer = async() => {
    try {
        const farmer = await axios.get(`https://farmer-manegement-systerm.onrender.com/farmer/total_farmer`)
        const fertilizer = await axios.get(`https://farmer-manegement-systerm.onrender.com/farmer/fertilizer`)
        const seed = await axios.get(`https://farmer-manegement-systerm.onrender.com/farmer/seed`)
        const crop = await axios.get(`https://farmer-manegement-systerm.onrender.com/farmer/total_crop`)
        setTotalFarmers(farmer.data.total)
        setTotalFertilizer(fertilizer.data.data.length);
        setTotalSeed(seed.data.data.length)
        setTotalCrop(crop.data.total)       
    } catch (error) {
        console.log("error is: ", error.message);
    }
  }

  useEffect(() => {
    totalFarmer();
  }, totalFarmer)
  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Mobile menu button */}
      <button onClick={() => setMobileMenu(!mobileMenu)}
        className="fixed top-20 left-4 z-50 lg:hidden bg-green-800 text-white p-2 rounded-lg shadow">
        {mobileMenu ? <X /> : <Menu />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-green-950 text-white p-6 flex flex-col transition-transform duration-300
        ${mobileMenu ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >

        <div className="mb-10">
          <h1 className="text-2xl font-bold">
            Agri<span className="text-lime-400">Connect</span>
          </h1>
          <p className="text-green-300 text-sm mt-1">
            Administration Panel
          </p>
        </div>

        <p className="text-xs uppercase tracking-widest text-green-400 mb-4">
          Menu
        </p>

        <nav className="flex flex-col gap-3">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button key={item.id} onClick={() => handleTab(item.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition
                ${
                  activeTab === item.id
                    ? "bg-green-700 text-white shadow-lg"
                    : "text-green-100 hover:bg-green-900"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-green-800 pt-5">
          <button onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-200 hover:bg-red-900/30 transition">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="w-full min-w-0 p-5 md:p-10 lg:p-12">

        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 pl-12 lg:pl-0">
          <div>
            <p className="text-green-700 font-medium text-sm">
              Welcome Back 👋
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mt-1">
              {activeTab === "dashboard"
                ? "Admin Dashboard"
                : activeTab === "admin"
                ? "Create Administrator"
                : "Manage Agriculture Data"}
            </h1>
            <p className="text-slate-500 mt-2">
              Manage your farming platform from one place.
            </p>
          </div>

          <div className="bg-white px-4 py-3 rounded-xl border border-slate-200 flex items-center gap-3">
            <div className="bg-green-100 text-green-800 p-2 rounded-full">
              <Users size={20} />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Administrator</p>
              <p className="text-xs text-slate-500">Management Panel</p>
            </div>
          </div>
        </header>

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">

            <div className="bg-linear-to-r from-green-800 to-green-600 rounded-2xl p-7 md:p-10 text-white">
              <p className="text-green-100 mb-2">AgriConnect Overview</p>
              <h2 className="text-2xl md:text-3xl font-bold">
                Growing a Better Future 🌱
              </h2>
              <p className="text-green-100 mt-3 max-w-xl">
                Manage farmers, agricultural products and farming
                information efficiently through your administration panel.
              </p>
              <button onClick={() => handleTab("data")}
                className="mt-6 bg-white text-green-800 px-5 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-green-50 transition">
                Manage Data <ArrowUpRight size={18} />
              </button>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-5">
                Platform Statistics
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {stats.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title}
                      className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition">
                      <div className="flex justify-between items-center">
                        <div className={`p-3 rounded-xl ${item.color}`}>
                          <Icon size={24} />
                        </div>
                        <ArrowUpRight className="text-slate-400" />
                      </div>

                      <p className="text-slate-500 mt-5 text-sm">
                        {item.title}
                      </p>
                      <h3 className="text-3xl font-bold text-slate-800 mt-1">
                        {item.value}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-800">
                Quick Actions
              </h2>
              <p className="text-slate-500 mt-1 mb-6">
                Quickly access important administration features.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleTab("admin")}
                  className="flex items-center justify-between border border-slate-200 p-5 rounded-xl hover:border-green-600 hover:bg-green-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <UserPlus className="text-green-700" />
                    <span className="font-semibold text-slate-700">
                      Create New Admin
                    </span>
                  </div>
                  <Plus />
                </button>

                <button onClick={() => handleTab("data")}
                  className="flex items-center justify-between border border-slate-200 p-5 rounded-xl hover:border-green-600 hover:bg-green-50 transition">
                  <div className="flex items-center gap-3">
                    <Database className="text-green-700" />
                    <span className="font-semibold text-slate-700">
                      Add Agriculture Data
                    </span>
                  </div>
                  <Plus />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Create Admin */}
        {activeTab === "admin" && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 md:p-10 border border-slate-200 shadow-sm">

            <div className="mb-8">
              <div className="inline-flex p-3 bg-green-100 text-green-800 rounded-xl mb-4">
                <UserPlus size={26} />
              </div>

              <h2 className="text-2xl font-bold text-slate-800">
                Register New Administrator
              </h2>
              <p className="text-slate-500 mt-2">
                Create an administrator account for your platform.
              </p>
            </div>

            <form onSubmit={registerAdmin} className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={registerInput.name}
                  onChange={handleInput}
                  required
                  placeholder="Enter full name"
                  className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={registerInput.email}
                  onChange={handleInput}
                  required
                  placeholder="admin@example.com"
                  className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={registerInput.password}
                  onChange={handleInput}
                  required
                  minLength={8}
                  placeholder="Create a strong password"
                  className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
                <p className="text-xs text-slate-400 mt-2">
                  Minimum 8 characters.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-green-800 hover:bg-green-900 text-white py-3 rounded-xl font-semibold transition active:scale-[0.98]"
              >
                Create Administrator
              </button>
            </form>
          </div>
        )}

        {/* Add Data */}
        {activeTab === "data" && (
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">
              Agriculture Data Management
            </h2>
            <p className="text-slate-500 mb-7">
              Add new agricultural information to your database.
            </p>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">

              {[
                {
                  title: "Fertilizers",
                  desc: "Manage fertilizer products and information.",
                  icon: FlaskConical,
                  route: "/admin_app/add_fertilizer",
                  color: "bg-orange-100 text-orange-700"
                },
                {
                  title: "Seeds",
                  desc: "Add and manage seed product details.",
                  icon: Wheat,
                  route: "/admin_app/add_seed",
                  color: "bg-yellow-100 text-yellow-700"
                },
                {
                  title: "Crop Information",
                  desc: "Manage crop details and farming information.",
                  icon: Sprout,
                  route: "/admin_app/add_crop",
                  color: "bg-green-100 text-green-700"
                }
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition"
                  >
                    <div className={`inline-flex p-4 rounded-xl ${item.color}`}>
                      <Icon size={28} />
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 mt-5">
                      {item.title}
                    </h3>

                    <p className="text-slate-500 text-sm mt-2 min-h-10">
                      {item.desc}
                    </p>

                    <button
                      onClick={() => navigate(item.route)}
                      className="mt-6 flex items-center justify-center gap-2 w-full bg-green-800 text-white py-3 rounded-xl hover:bg-green-900 transition font-medium"
                    >
                      Add Information <ArrowUpRight size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Content;
