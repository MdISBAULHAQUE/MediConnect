import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Clock, 
  Calendar as CalendarIcon, 
  Stethoscope,
  Heart,
  Brain,
  Eye,
  Bone,
  Baby
} from "lucide-react";

export function PatientDoctors() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const doctors = [
    {
      id: 1,
      name: "Dr. Ashique Ahmed",
      specialty: "Cardiology",
      rating: 4.9,
      reviews: 156,
      experience: "12 years",
      location: "New York, NY",
      fee: "$200",
      avatar: "SW",
      availability: "Available Today",
      status: "online",
      nextSlot: "2:00 PM",
      bio: "Board-certified cardiologist specializing in interventional cardiology and heart disease prevention.",
      languages: ["English", "Spanish"],
      education: "Harvard Medical School"
    },
    {
      id: 2,
      name: "Dr.Hamid Ali",
      specialty: "Neurology",
      rating: 4.8,
      reviews: 203,
      experience: "15 years",
      location: "Berhampore",
      fee: "800",
      avatar: "MC",
      availability: "Available Tomorrow",
      status: "busy",
      nextSlot: "10:30 AM",
      bio: "Expert in neurological disorders with focus on epilepsy and movement disorders.",
      languages: ["English", "Bengali"],
      education: "Johns Hopkins University"
    },
    {
      id: 3,
      name: "Dr. S Mitra",
      specialty: "Dermatology",
      rating: 4.7,
      reviews: 124,
      experience: "8 years",
      location: "Chicago, IL",
      fee: "500",
      avatar: "ED",
      availability: "Available Today",
      status: "online",
      nextSlot: "4:30 PM",
      bio: "Dermatologist with expertise in skin cancer detection and cosmetic dermatology.",
      languages: ["English", "Hindi","Bengali"],
      education: "Mayo Clinic School of Medicine"
    },
    {
      id: 4,
      name: "Dr. Nawaj Karim",
      specialty: "Orthopedics",
      rating: 4.9,
      reviews: 189,
      experience: "20 years",
      location: "Berhampore, MSD",
      fee: "700",
      avatar: "JW",
      availability: "Available Today",
      status: "online",
      nextSlot: "1:15 PM",
      bio: "Orthopedic surgeon specializing in sports medicine and joint replacement.",
      languages: ["English","Bengali"],
      education: "Stanford University School of Medicine"
    },
    {
      id: 5,
      name: "Dr.Bholanath Aich",
      specialty: "Pediatrics",
      rating: 4.8,
      reviews: 167,
      experience: "10 years",
      location: "Little Heart Diagno Centre",
      fee: "800",
      avatar: "LA",
      availability: "Available Tomorrow",
      status: "offline",
      nextSlot: "9:00 AM",
      bio: "Pediatrician dedicated to providing comprehensive care for children and adolescents.",
      languages: ["English", "Hindi"],
      education: "University of Miami School of Medicine"
    },
    {
      id: 6,
      name: "Dr. Farman Ali",
      specialty: "Ophthalmology",
      rating: 4.6,
      reviews: 92,
      experience: "14 years",
      location: "Berhampore,WB",
      fee: "600",
      avatar: "RT",
      availability: "Available Today",
      status: "online",
      nextSlot: "3:45 PM",
      bio: "Ophthalmologist specializing in cataract surgery and retinal diseases.",
      languages: ["English","Bengali"],
      education: "University of Washington School of Medicine"
    }
  ];

  const specialties = [
    { value: "all", label: "All Specialties", icon: Stethoscope },
    { value: "cardiology", label: "Cardiology", icon: Heart },
    { value: "neurology", label: "Neurology", icon: Brain },
    { value: "dermatology", label: "Dermatology", icon: Stethoscope },
    { value: "orthopedics", label: "Orthopedics", icon: Bone },
    { value: "pediatrics", label: "Pediatrics", icon: Baby },
    { value: "ophthalmology", label: "Ophthalmology", icon: Eye },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-success/10 text-success border-success/20';
      case 'busy': return 'bg-warning/10 text-warning border-warning/20';
      case 'offline': return 'bg-muted text-muted-foreground border-muted';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === "all" || 
                            doctor.specialty.toLowerCase() === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const BookingDialog = ({ doctor }: { doctor: any }) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">
          <CalendarIcon className="mr-2 h-4 w-4" />
          Book Appointment
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Book Appointment with {doctor.name}</DialogTitle>
          <DialogDescription>
            {doctor.specialty} • {doctor.fee} consultation fee
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-3">Select Date</h4>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
            />
          </div>
          <div>
            <h4 className="font-medium mb-3">Available Times</h4>
            <div className="grid grid-cols-2 gap-2">
              {["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"].map((time) => (
                <Button key={time} variant="outline" size="sm">
                  {time}
                </Button>
              ))}
            </div>
            <div className="mt-4 space-y-3">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium">Consultation Type</p>
                <p className="text-sm text-muted-foreground">In-person visit</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium">Duration</p>
                <p className="text-sm text-muted-foreground">30 minutes</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium">Fee</p>
                <p className="text-sm text-muted-foreground">{doctor.fee}</p>
              </div>
            </div>
            <Button className="w-full mt-4">
              Confirm Booking
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Find Doctors</h1>
          <p className="text-muted-foreground mt-1">Search and book appointments with qualified healthcare professionals</p>
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Advanced Filters
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="medical-card">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search doctors by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
              <SelectTrigger className="w-full lg:w-[200px]">
                <SelectValue placeholder="Select specialty" />
              </SelectTrigger>
              <SelectContent>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty.value} value={specialty.value}>
                    <div className="flex items-center">
                      <specialty.icon className="mr-2 h-4 w-4" />
                      {specialty.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Specialty Quick Filters */}
      <div className="flex flex-wrap gap-2">
        {specialties.slice(1).map((specialty) => (
          <Button
            key={specialty.value}
            variant={selectedSpecialty === specialty.value ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedSpecialty(specialty.value)}
            className="flex items-center"
          >
            <specialty.icon className="mr-2 h-4 w-4" />
            {specialty.label}
          </Button>
        ))}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Showing {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''}
          {selectedSpecialty !== "all" && ` in ${specialties.find(s => s.value === selectedSpecialty)?.label}`}
        </p>
        <Select defaultValue="rating">
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rating">Rating</SelectItem>
            <SelectItem value="experience">Experience</SelectItem>
            <SelectItem value="fee">Fee</SelectItem>
            <SelectItem value="availability">Availability</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="medical-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                      {doctor.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-xl">{doctor.name}</CardTitle>
                    <CardDescription className="text-base">{doctor.specialty}</CardDescription>
                    <div className="flex items-center mt-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm font-medium">{doctor.rating}</span>
                      <span className="ml-1 text-sm text-muted-foreground">({doctor.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
                <Badge className={`medical-badge ${getStatusColor(doctor.status)}`}>
                  {doctor.status}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{doctor.bio}</p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  {doctor.experience}
                </div>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  {doctor.location}
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-primary">{doctor.availability}</p>
                  <p className="text-sm text-muted-foreground">Next slot: {doctor.nextSlot}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Consultation fee</p>
                  <p className="font-semibold text-foreground">{doctor.fee}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Languages:</span>
                {doctor.languages.map((lang, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {lang}
                  </Badge>
                ))}
              </div>

              <div className="flex space-x-2 pt-2">
                <Button variant="outline" className="flex-1">
                  View Profile
                </Button>
                <div className="flex-1">
                  <BookingDialog doctor={doctor} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <Card className="medical-card">
          <CardContent className="p-8 text-center">
            <Stethoscope className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No doctors found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or browse all specialties
            </p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => {
                setSearchTerm("");
                setSelectedSpecialty("all");
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}