"use client"
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

function AdminUserRolesPage() {
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("user");
    const [staff, setStaff] = useState([]);

    const roles = ["user", "staff"];

    async function getStaff() {
        try {
            const res = await fetch("/api/users/getStaff", {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            const data = await res.json();
            if (data.success) setStaff(data.data);
            else toast.error(data.message);
        } catch (err) {
            toast.error("Failed to fetch staff");
        }
    }

    async function updateRole() {
        if (!email) return toast.error("Please enter user email");

        try {
            const res = await fetch("/api/users/updateRole", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, role }),
            });
            const data = await res.json();

            if (data.success) {
                toast.success(data.message);
                setEmail("");
                setRole("user");
                getStaff();
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error("Failed to update role");
        }
    }

    useEffect(() => {
        getStaff();
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin User Role Management</h1>
            <div className="bg-white rounded-lg shadow-lg p-6 mb-10 border-t-4 border-blue-600">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Update User Role</h2>
                <div className="flex gap-8">
                    <input type="email" placeholder="Enter user email" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                    <select value={role} onChange={(e) => setRole(e.target.value)} className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        {roles.map(r => (
                            <option key={r} value={r}>{r.toUpperCase()}</option>
                        ))}
                    </select>
                    <button onClick={updateRole} className="bg-secondary cursor-pointer text-white font-semibold px-6 py-2 rounded-lg transition">Update Role</button>
                </div>
            </div>
            <div className='mt-6'>
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Current Staff Members</h2>
                {staff.length === 0 ? (
                    <p className="text-gray-500">No staff members found.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {staff.map(user => (
                            <div key={user.id} className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center gap-4 text-center hover:shadow-lg transition">
                                <div className="w-16 h-16 bg-gray-200 rounded-full mb-3 flex items-center justify-center text-gray-500 text-xl">
                                    {user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                                </div>
                                <p className="font-semibold text-gray-700">{user.name || user.email}</p>
                                <span className="mt-2 px-3 py-1 bg-green-200 text-green-800 rounded-full text-sm font-medium">STAFF</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminUserRolesPage;