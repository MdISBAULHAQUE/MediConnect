import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, Clock, MapPin, Search, Plus, Video, Phone, FileText, Star } from "lucide-react";

export function PatientAppointments() {
  const [searchTerm, setSearchTerm] = useState("");

  const appointments = {
    upcoming: [
      {
        id: 1,
        doctor: "Dr. Sarah Wilson",
        specialty: "Cardiology",
        date: "Today",
        time: "2:00 PM",
        type: "Follow-up",
        status: "confirmed",
        location: "New York Medical Center",
        duration: "30 min",
        fee: "$200",
        avatar: "SW",
        notes: "Follow-up on blood pressure medication",
        appointmentType: "in-person"
      },
      {
        id: 2,
        doctor: "Dr. Michael Chen",
        specialty: "Neurology",
        date: "Dec 22",
        time: "10:30 AM",
        type: "Consultation",
        status: "confirmed",
        location: "Virtual Consultation",
        duration: "45 min",
        fee: "$250",
        avatar: "MC",
        notes: "Initial consultation for headaches",
        appointmentType: "video"
      },
      {
        id: 3,
        doctor: "Dr. Emma Davis",
        specialty: "Dermatology",
        date: "Dec 25",
        time: "3:00 PM",
        type: "Check-up",
        status: "pending",
        location: "Chicago Dermatology Clinic",
        duration: "30 min",
        fee: "$180",
        avatar: "ED",
        notes: "Annual skin cancer screening",
        appointmentType: "in-person"
      }
    ],
    past: [
      {
        id: 4,
        doctor: "Dr. James Wilson",
        specialty: "Orthopedics",
        date: "Dec 15",
        time: "1:15 PM",
        type: "Follow-up",
        status: "completed",
        location: "Houston Sports Medicine",
        duration: "30 min",
        fee: "$220",
        avatar: "JW",
        notes: "Post-surgery knee examination",
        appointmentType: "in-person",
        rating: 5,
        review: "Excellent care and very thorough examination."
      },
      {
        id: 5,
        doctor: "Dr. Lisa Anderson",
        specialty: "Pediatrics",
        date: "Dec 10",
        time: "9:00 AM",
        type: "Check-up",
        status: "completed",
        location: "Miami Children's Hospital",
        duration: "45 min",
        fee: "$150",
        avatar: "LA",
        notes: "Annual wellness visit",
        appointmentType: "in-person",
        rating: 4,
        review: "Very good with children, professional service."
      },
      {
        id: 6,
        doctor: "Dr. Robert Taylor",
        specialty: "Ophthalmology",
        date: "Dec 5",
        time: "3:45 PM",
        type: "Consultation",
        status: "completed",
        location: "Virtual Consultation",
        duration: "30 min",
        fee: "$190",
        avatar: "RT",
        notes: "Eye strain and vision concerns",
        appointmentType: "video",
        rating: 5,
        review: "Very helpful consultation, got new prescription glasses."
      }
    ],
    cancelled: [
      {
        id: 7,
        doctor: "Dr. Maria Garcia",
        specialty: "Internal Medicine",
        date: "Dec 12",
        time: "11:00 AM",
        type: "Consultation",
        status: "cancelled",
        location: "Downtown Medical Center",
        duration: "30 min",
        fee: "$180",
        avatar: "MG",
        notes: "General health consultation",
        appointmentType: "in-person",
        cancelReason: "Doctor unavailable"
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-success/10 text-success border-success/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      case 'completed': return 'bg-primary/10 text-primary border-primary/20';
      case 'cancelled': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const AppointmentCard = ({ appointment, showActions = true }: { appointment: any, showActions?: boolean }) => (
    <Card className="medical-card hover:shadow-lg transition-shadow">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {appointment.avatar}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-foreground">{appointment.doctor}</h3>
              <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
              <p className="text-sm text-primary font-medium">{appointment.type}</p>
            </div>
          </div>
          <Badge className={`medical-badge ${getStatusColor(appointment.status)}`}>
            {appointment.status}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
          <div className="flex items-center text-muted-foreground">
            <Calendar className="h-4 w-4 mr-2" />
            {appointment.date}
          </div>
          <div className="flex items-center text-muted-foreground">
            <Clock className="h-4 w-4 mr-2" />
            {appointment.time} ({appointment.duration})
          </div>
        </div>

        <div className="flex items-center mb-3 text-sm text-muted-foreground">
          {appointment.appointmentType === 'video' ? (
            <Video className="h-4 w-4 mr-2" />
          ) : (
            <MapPin className="h-4 w-4 mr-2" />
          )}
          {appointment.location}
        </div>

        <div className="p-3 bg-muted/50 rounded-lg mb-3">
          <p className="text-sm text-muted-foreground mb-1">Notes:</p>
          <p className="text-sm">{appointment.notes}</p>
          {appointment.cancelReason && (
            <>
              <p className="text-sm text-muted-foreground mb-1 mt-2">Cancellation Reason:</p>
              <p className="text-sm text-destructive">{appointment.cancelReason}</p>
            </>
          )}
        </div>

        {appointment.rating && (
          <div className="mb-3 p-3 bg-primary/5 rounded-lg">
            <div className="flex items-center mb-2">
              <span className="text-sm font-medium mr-2">Your Rating:</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 ${i < appointment.rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground'}`} 
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{appointment.review}</p>
          </div>
        )}

        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted-foreground">Fee:</span>
          <span className="font-semibold">{appointment.fee}</span>
        </div>

        {showActions && (
          <div className="flex space-x-2">
            {appointment.status === 'confirmed' && appointment.appointmentType === 'video' && (
              <Button size="sm" className="flex-1">
                <Video className="mr-2 h-4 w-4" />
                Join Call
              </Button>
            )}
            {appointment.status === 'confirmed' && (
              <Button size="sm" variant="outline" className="flex-1">
                Reschedule
              </Button>
            )}
            {appointment.status === 'pending' && (
              <Button size="sm" variant="outline" className="flex-1">
                Cancel
              </Button>
            )}
            {appointment.status === 'completed' && !appointment.rating && (
              <Button size="sm" variant="outline" className="flex-1">
                <Star className="mr-2 h-4 w-4" />
                Rate Visit
              </Button>
            )}
            <Button size="sm" variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Details
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Appointments</h1>
          <p className="text-muted-foreground mt-1">Manage your medical appointments and consultations</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Book Appointment
        </Button>
      </div>

      {/* Search */}
      <Card className="medical-card">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search appointments by doctor or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{appointments.upcoming.length}</div>
            <p className="text-sm text-muted-foreground">Upcoming</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-success">
              {appointments.upcoming.filter(a => a.status === 'confirmed').length}
            </div>
            <p className="text-sm text-muted-foreground">Confirmed</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-secondary">{appointments.past.length}</div>
            <p className="text-sm text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-warning">
              {appointments.upcoming.filter(a => a.status === 'pending').length}
            </div>
            <p className="text-sm text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
      </div>

      {/* Appointments Tabs */}
      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upcoming">Upcoming ({appointments.upcoming.length})</TabsTrigger>
          <TabsTrigger value="past">Past ({appointments.past.length})</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled ({appointments.cancelled.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid gap-4">
            {appointments.upcoming.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
          {appointments.upcoming.length === 0 && (
            <Card className="medical-card">
              <CardContent className="p-8 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No upcoming appointments</h3>
                <p className="text-muted-foreground mb-4">Book your next appointment with a healthcare professional</p>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <div className="grid gap-4">
            {appointments.past.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cancelled" className="space-y-4">
          <div className="grid gap-4">
            {appointments.cancelled.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} showActions={false} />
            ))}
          </div>
          {appointments.cancelled.length === 0 && (
            <Card className="medical-card">
              <CardContent className="p-8 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No cancelled appointments</h3>
                <p className="text-muted-foreground">Great! You haven't cancelled any appointments recently.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Next Appointment Alert */}
      {appointments.upcoming.length > 0 && (
        <Card className="medical-card border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-primary">Next Appointment</h4>
                <p className="text-sm text-muted-foreground">
                  {appointments.upcoming[0].doctor} • {appointments.upcoming[0].date} at {appointments.upcoming[0].time}
                </p>
              </div>
              <div className="flex space-x-2">
                {appointments.upcoming[0].appointmentType === 'video' && (
                  <Button size="sm">
                    <Video className="mr-2 h-4 w-4" />
                    Join Call
                  </Button>
                )}
                <Button size="sm" variant="outline">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}