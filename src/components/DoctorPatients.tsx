import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Search, Filter, Plus, Phone, Mail, Calendar, FileText } from "lucide-react";

export function DoctorPatients() {
  const [searchTerm, setSearchTerm] = useState("");

  const patients = [
    {
      id: 1,
      name: "Sarah Johnson",
      age: 34,
      gender: "Female",
      condition: "Hypertension",
      lastVisit: "Dec 15, 2024",
      nextAppointment: "Dec 25, 2024",
      status: "stable",
      phone: "(555) 123-4567",
      email: "sarah.j@email.com",
      notes: "Responds well to current medication"
    },
    {
      id: 2,
      name: "Michael Chen",
      age: 45,
      gender: "Male",
      condition: "Type 2 Diabetes",
      lastVisit: "Dec 18, 2024",
      nextAppointment: "Jan 15, 2025",
      status: "monitoring",
      phone: "(555) 234-5678",
      email: "m.chen@email.com",
      notes: "Blood sugar levels improving"
    },
    {
      id: 3,
      name: "Emma Davis",
      age: 28,
      gender: "Female",
      condition: "Asthma",
      lastVisit: "Dec 10, 2024",
      nextAppointment: "Dec 22, 2024",
      status: "improved",
      phone: "(555) 345-6789",
      email: "emma.davis@email.com",
      notes: "Symptoms much better with new inhaler"
    },
    {
      id: 4,
      name: "James Wilson",
      age: 52,
      gender: "Male",
      condition: "Cardiovascular Disease",
      lastVisit: "Dec 16, 2024",
      nextAppointment: "Dec 23, 2024",
      status: "attention",
      phone: "(555) 456-7890",
      email: "j.wilson@email.com",
      notes: "Requires close monitoring"
    },
    {
      id: 5,
      name: "Lisa Anderson",
      age: 39,
      gender: "Female",
      condition: "Migraine",
      lastVisit: "Dec 12, 2024",
      nextAppointment: "Jan 10, 2025",
      status: "stable",
      phone: "(555) 567-8901",
      email: "lisa.a@email.com",
      notes: "Preventive medication working well"
    },
    {
      id: 6,
      name: "Robert Taylor",
      age: 61,
      gender: "Male",
      condition: "Arthritis",
      lastVisit: "Dec 14, 2024",
      nextAppointment: "Dec 28, 2024",
      status: "monitoring",
      phone: "(555) 678-9012",
      email: "r.taylor@email.com",
      notes: "Joint pain manageable with current treatment"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable': return 'bg-success/10 text-success border-success/20';
      case 'improved': return 'bg-primary/10 text-primary border-primary/20';
      case 'monitoring': return 'bg-warning/10 text-warning border-warning/20';
      case 'attention': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Patients</h1>
          <p className="text-muted-foreground mt-1">Manage your patient records and information</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Add Patient
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="medical-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients by name or condition..."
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

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{patients.length}</div>
            <p className="text-sm text-muted-foreground">Total Patients</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-success">
              {patients.filter(p => p.status === 'stable').length}
            </div>
            <p className="text-sm text-muted-foreground">Stable</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-warning">
              {patients.filter(p => p.status === 'monitoring').length}
            </div>
            <p className="text-sm text-muted-foreground">Monitoring</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-destructive">
              {patients.filter(p => p.status === 'attention').length}
            </div>
            <p className="text-sm text-muted-foreground">Needs Attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} className="medical-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {getInitials(patient.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{patient.name}</CardTitle>
                    <CardDescription>
                      {patient.age} years • {patient.gender}
                    </CardDescription>
                  </div>
                </div>
                <Badge className={`medical-badge ${getStatusColor(patient.status)}`}>
                  {patient.status}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Condition</p>
                  <p className="font-medium">{patient.condition}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Last Visit</p>
                  <p className="font-medium">{patient.lastVisit}</p>
                </div>
              </div>

              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Next Appointment</p>
                <div className="flex items-center text-sm font-medium">
                  <Calendar className="h-4 w-4 mr-2 text-primary" />
                  {patient.nextAppointment}
                </div>
              </div>

              <div>
                <p className="text-muted-foreground text-sm mb-1">Notes</p>
                <p className="text-sm">{patient.notes}</p>
              </div>

              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{patient.phone}</span>
                <Mail className="h-4 w-4 ml-4" />
                <span>{patient.email}</span>
              </div>

              <div className="flex space-x-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <FileText className="mr-2 h-4 w-4" />
                  View Records
                </Button>
                <Button size="sm" className="flex-1">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <Card className="medical-card">
          <CardContent className="p-8 text-center">
            <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No patients found</h3>
            <p className="text-muted-foreground">
              {searchTerm ? 'Try adjusting your search criteria' : 'Start by adding your first patient'}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}