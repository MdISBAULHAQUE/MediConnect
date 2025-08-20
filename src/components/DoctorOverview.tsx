import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Users, FileText, Clock, TrendingUp, Activity } from "lucide-react";
import { useAuth } from "@/App";

export function DoctorOverview() {
  const { user } = useAuth();

  const stats = [
    { title: "Today's Appointments", value: "8", icon: Calendar, change: "+2 from yesterday" },
    { title: "Total Patients", value: "247", icon: Users, change: "+12 this month" },
    { title: "Prescriptions", value: "34", icon: FileText, change: "+5 this week" },
    { title: "Avg. Wait Time", value: "12 min", icon: Clock, change: "-3 min improved" },
  ];

  const upcomingAppointments = [
    { time: "09:00 AM", patient: "Sarah Johnson", type: "Consultation", status: "confirmed" },
    { time: "10:30 AM", patient: "Michael Chen", type: "Follow-up", status: "confirmed" },
    { time: "02:00 PM", patient: "Emma Davis", type: "Check-up", status: "pending" },
    { time: "03:30 PM", patient: "James Wilson", type: "Consultation", status: "confirmed" },
  ];

  const recentPatients = [
    { name: "Alice Brown", lastVisit: "2 days ago", condition: "Hypertension", status: "stable" },
    { name: "Robert Taylor", lastVisit: "1 week ago", condition: "Diabetes", status: "monitoring" },
    { name: "Lisa Anderson", lastVisit: "3 days ago", condition: "Asthma", status: "improved" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome back, Dr. {user?.name}</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your practice today</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Activity className="mr-2 h-4 w-4" />
          Quick Actions
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="medical-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments */}
        <Card className="medical-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="mr-2 h-5 w-5 text-primary" />
              Today's Appointments
            </CardTitle>
            <CardDescription>Manage your scheduled appointments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{appointment.patient}</p>
                    <p className="text-sm text-muted-foreground">{appointment.type} • {appointment.time}</p>
                  </div>
                  <Badge 
                    variant={appointment.status === 'confirmed' ? 'default' : 'secondary'}
                    className="medical-badge"
                  >
                    {appointment.status}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Appointments
            </Button>
          </CardContent>
        </Card>

        {/* Recent Patients */}
        <Card className="medical-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="mr-2 h-5 w-5 text-primary" />
              Recent Patients
            </CardTitle>
            <CardDescription>Your recently treated patients</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPatients.map((patient, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{patient.name}</p>
                    <p className="text-sm text-muted-foreground">{patient.condition} • {patient.lastVisit}</p>
                  </div>
                  <Badge 
                    variant={patient.status === 'stable' ? 'default' : patient.status === 'improved' ? 'secondary' : 'outline'}
                    className="medical-badge"
                  >
                    {patient.status}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Patients
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="medical-card">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and shortcuts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col space-y-2">
              <Calendar className="h-6 w-6" />
              <span className="text-sm">Schedule</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col space-y-2">
              <FileText className="h-6 w-6" />
              <span className="text-sm">Prescribe</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span className="text-sm">Add Patient</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col space-y-2">
              <Activity className="h-6 w-6" />
              <span className="text-sm">Analytics</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}