import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, User, Search, Filter, Plus } from "lucide-react";

export function DoctorAppointments() {
  const [searchTerm, setSearchTerm] = useState("");

  const appointments = {
    today: [
      { id: 1, time: "09:00 AM", patient: "Sarah Johnson", type: "Consultation", duration: "30 min", status: "confirmed", notes: "Follow-up on blood pressure" },
      { id: 2, time: "10:30 AM", patient: "Michael Chen", type: "Follow-up", duration: "45 min", status: "confirmed", notes: "Diabetes management review" },
      { id: 3, time: "02:00 PM", patient: "Emma Davis", type: "Check-up", duration: "30 min", status: "pending", notes: "Annual physical examination" },
      { id: 4, time: "03:30 PM", patient: "James Wilson", type: "Consultation", duration: "30 min", status: "confirmed", notes: "New patient consultation" },
    ],
    upcoming: [
      { id: 5, date: "Dec 21", time: "09:00 AM", patient: "Lisa Anderson", type: "Follow-up", duration: "30 min", status: "confirmed", notes: "Asthma management" },
      { id: 6, date: "Dec 21", time: "11:00 AM", patient: "Robert Taylor", type: "Consultation", duration: "45 min", status: "confirmed", notes: "Cardiovascular assessment" },
      { id: 7, date: "Dec 22", time: "10:00 AM", patient: "Alice Brown", type: "Check-up", duration: "30 min", status: "pending", notes: "Hypertension monitoring" },
      { id: 8, date: "Dec 22", time: "02:30 PM", patient: "David Martinez", type: "Follow-up", duration: "30 min", status: "confirmed", notes: "Post-surgery check" },
    ],
    past: [
      { id: 9, date: "Dec 18", time: "09:00 AM", patient: "Jennifer Lee", type: "Consultation", duration: "30 min", status: "completed", notes: "Migraine treatment" },
      { id: 10, date: "Dec 18", time: "11:30 AM", patient: "Mark Johnson", type: "Follow-up", duration: "45 min", status: "completed", notes: "Diabetes follow-up" },
      { id: 11, date: "Dec 17", time: "02:00 PM", patient: "Nancy Williams", type: "Check-up", duration: "30 min", status: "completed", notes: "Routine check-up" },
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-success/10 text-success border-success/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      case 'completed': return 'bg-primary/10 text-primary border-primary/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const AppointmentCard = ({ appointment, showDate = false }: { appointment: any, showDate?: boolean }) => (
    <Card className="medical-card hover:shadow-lg transition-shadow">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{appointment.patient}</h3>
              <p className="text-sm text-muted-foreground">{appointment.type}</p>
            </div>
          </div>
          <Badge className={`medical-badge ${getStatusColor(appointment.status)}`}>
            {appointment.status}
          </Badge>
        </div>

        <div className="flex items-center space-x-4 mb-3 text-sm text-muted-foreground">
          {showDate && (
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {appointment.date}
            </div>
          )}
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {appointment.time} ({appointment.duration})
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3">{appointment.notes}</p>

        <div className="flex space-x-2">
          <Button size="sm" variant="outline">
            View Details
          </Button>
          {appointment.status === 'pending' && (
            <Button size="sm">
              Confirm
            </Button>
          )}
          {appointment.status === 'confirmed' && (
            <Button size="sm" variant="outline">
              Reschedule
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Appointments</h1>
          <p className="text-muted-foreground mt-1">Manage your patient appointments and schedule</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          New Appointment
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="medical-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search appointments by patient name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="flex items-center">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Appointments Tabs */}
      <Tabs defaultValue="today" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="today">Today ({appointments.today.length})</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming ({appointments.upcoming.length})</TabsTrigger>
          <TabsTrigger value="past">Past ({appointments.past.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-4">
          <div className="grid gap-4">
            {appointments.today.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid gap-4">
            {appointments.upcoming.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} showDate />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <div className="grid gap-4">
            {appointments.past.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} showDate />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{appointments.today.length}</div>
            <p className="text-sm text-muted-foreground">Today</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-secondary">{appointments.upcoming.length}</div>
            <p className="text-sm text-muted-foreground">Upcoming</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-success">
              {appointments.today.filter(a => a.status === 'confirmed').length}
            </div>
            <p className="text-sm text-muted-foreground">Confirmed</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-warning">
              {appointments.today.filter(a => a.status === 'pending').length}
            </div>
            <p className="text-sm text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}