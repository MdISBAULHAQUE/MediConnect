import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DoctorSidebar } from "@/components/DoctorSidebar";
import { DoctorOverview } from "@/components/DoctorOverview";
import { DoctorAppointments } from "@/components/DoctorAppointments";
import { DoctorPatients } from "@/components/DoctorPatients";
import { DoctorPrescriptions } from "@/components/DoctorPrescriptions";
import { DoctorProfile } from "@/components/DoctorProfile";

const DoctorDashboard = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <DoctorSidebar />
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Navigate to="/doctor-dashboard/overview" replace />} />
            <Route path="/overview" element={<DoctorOverview />} />
            <Route path="/appointments" element={<DoctorAppointments />} />
            <Route path="/patients" element={<DoctorPatients />} />
            <Route path="/prescriptions" element={<DoctorPrescriptions />} />
            <Route path="/profile" element={<DoctorProfile />} />
          </Routes>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default DoctorDashboard;