import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PatientSidebar } from "@/components/PatientSidebar";
import { PatientOverview } from "@/components/PatientOverview";
import { PatientDoctors } from "@/components/PatientDoctors";
import { PatientAppointments } from "@/components/PatientAppointments";
import { PatientRecords } from "@/components/PatientRecords";
import { PatientProfile } from "@/components/PatientProfile";

const PatientDashboard = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <PatientSidebar />
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Navigate to="/patient-dashboard/overview" replace />} />
            <Route path="/overview" element={<PatientOverview />} />
            <Route path="/doctors" element={<PatientDoctors />} />
            <Route path="/appointments" element={<PatientAppointments />} />
            <Route path="/records" element={<PatientRecords />} />
            <Route path="/profile" element={<PatientProfile />} />
          </Routes>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default PatientDashboard;