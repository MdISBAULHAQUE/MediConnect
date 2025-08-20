import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Heart, FileText, Clock, AlertCircle, CheckCircle, Stethoscope } from "lucide-react";
import { useAuth } from "@/App";

export function PatientOverview() {
  const { user } = useAuth();

  const healthStats = [
    { title: "Next Appointment", value: "Today, 2:00 PM", icon: Calendar, status: "upcoming" },
    { title: "Last Check-up", value: "2 weeks ago", icon: Heart, status: "good" },
    { title: "Prescriptions", value: "3 Active", icon: FileText, status: "active" },
    { title: "Health Score", value: "85/100", icon: CheckCircle, status: "excellent" },
  ];

  const upcomingAppointments = [
    { date: "Today", time: "2:00 PM", doctor: "Dr. Sarah Wilson", specialty: "Cardiology", type: "Follow-up" },
    { date: "Thu, Dec 21", time: "10:30 AM", doctor: "Dr. Michael Chen", specialty: "General Medicine", type: "Check-up" },
    { date: "Mon, Dec 25", time: "3:00 PM", doctor: "Dr. Emma Davis", specialty: "Dermatology", type: "Consultation" },
  ];

  const recentRecords = [
    { date: "Dec 15, 2024", type: "Blood Test", doctor: "Dr. Sarah Wilson", result: "Normal", status: "completed" },
    { date: "Dec 10, 2024", type: "Prescription", doctor: "Dr. Michael Chen", result: "Medication Updated", status: "active" },
    { date: "Dec 5, 2024", type: "X-Ray", doctor: "Dr. Emma Davis", result: "Clear", status: "completed" },
  ];

  const activePrescriptions = [
    { medication: "Lisinopril 10mg", dosage: "Once daily", doctor: "Dr. Sarah Wilson", expires: "Jan 15, 2025" },
    { medication: "Metformin 500mg", dosage: "Twice daily", doctor: "Dr. Michael Chen", expires: "Feb 20, 2025" },
    { medication: "Vitamin D3", dosage: "Once daily", doctor: "Dr. Sarah Wilson", expires: "Mar 1, 2025" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Hello, {user?.name}</h1>
          <p className="text-muted-foreground mt-1">Here's your health overview and upcoming appointments</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Stethoscope className="mr-2 h-4 w-4" />
          Find Doctor
        </Button>
      </div>

      {/* Health Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {healthStats.map((stat, index) => (
          <Card key={index} className="medical-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <Badge 
                variant={stat.status === 'excellent' || stat.status === 'good' ? 'default' : 'secondary'}
                className="medical-badge mt-2"
              >
                {stat.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card className="medical-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="mr-2 h-5 w-5 text-primary" />
              Upcoming Appointments
            </CardTitle>
            <CardDescription>Your scheduled medical appointments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{appointment.doctor}</p>
                    <p className="text-sm text-muted-foreground">{appointment.specialty} • {appointment.type}</p>
                    <p className="text-sm text-primary font-medium">{appointment.date} at {appointment.time}</p>
                  </div>
                  <Badge className="medical-badge">
                    {index === 0 ? 'Today' : 'Scheduled'}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Book New Appointment
            </Button>
          </CardContent>
        </Card>

        {/* Recent Medical Records */}
        <Card className="medical-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="mr-2 h-5 w-5 text-primary" />
              Recent Medical Records
            </CardTitle>
            <CardDescription>Your latest medical tests and procedures</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentRecords.map((record, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{record.type}</p>
                    <p className="text-sm text-muted-foreground">{record.doctor} • {record.date}</p>
                    <p className="text-sm text-foreground">{record.result}</p>
                  </div>
                  <Badge 
                    variant={record.status === 'completed' ? 'default' : 'secondary'}
                    className="medical-badge"
                  >
                    {record.status}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Records
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Active Prescriptions */}
      <Card className="medical-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5 text-primary" />
            Active Prescriptions
          </CardTitle>
          <CardDescription>Your current medications and supplements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activePrescriptions.map((prescription, index) => (
              <div key={index} className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium text-foreground">{prescription.medication}</h4>
                <p className="text-sm text-muted-foreground mb-2">{prescription.dosage}</p>
                <p className="text-xs text-muted-foreground">Prescribed by {prescription.doctor}</p>
                <p className="text-xs text-primary font-medium">Expires: {prescription.expires}</p>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            Request Prescription Refill
          </Button>
        </CardContent>
      </Card>

      {/* Health Alerts */}
      <Card className="medical-card border-warning/20 bg-warning/5">
        <CardHeader>
          <CardTitle className="flex items-center text-warning">
            <AlertCircle className="mr-2 h-5 w-5" />
            Health Reminders
          </CardTitle>
          <CardDescription>Important health tasks and reminders</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-warning/10 rounded-lg">
              <div>
                <p className="font-medium text-foreground">Annual Physical Exam Due</p>
                <p className="text-sm text-muted-foreground">Schedule your yearly check-up</p>
              </div>
              <Button size="sm" variant="outline">
                Schedule
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-warning/10 rounded-lg">
              <div>
                <p className="font-medium text-foreground">Prescription Renewal</p>
                <p className="text-sm text-muted-foreground">Lisinopril expires in 30 days</p>
              </div>
              <Button size="sm" variant="outline">
                Renew
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}