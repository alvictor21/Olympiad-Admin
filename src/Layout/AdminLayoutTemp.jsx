import React from "react";
import SidebarComp from "../components/SidebarComp";
import Dashboard from "../components/Dashboard";
import { Outlet } from 'react-router-dom'

export default function AdminLayout(){
    return(
        <>
            <div className="min-h-screen bg-amber-500 text-white flex">
            <SidebarComp />
            <main className="ml-64 flex-1 p-8">
                <Outlet /> {/* halaman aktif dirender di sini */}
            </main>
            </div>
        </>
    )
}