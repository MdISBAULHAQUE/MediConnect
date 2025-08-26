import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/App";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Stethoscope, 
  Clock, 
  Star,
  Edit,
  Save,
  Award
} from "lucide-react";

export function DoctorProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  const [profile, setProfile] = useState({
    name: user?.name || "Dr. Ashique Ahmed",
    email: "dr.ashique@medpulse.com",
    phone: "(555) 123-4567",
    specialization: "Cardiology",
    license: "MD123456789",
    experience: "12 years",
    location: "Kolkata , WB",
    bio: "Board-certified cardiologist with expertise in interventional cardiology and heart disease prevention. Passionate about providing comprehensive cardiac care with a focus on patient education and preventive medicine.",
    education: "MD from Harvard Medical School, Residency at Johns Hopkins",
    certifications: ["Board Certified in Cardiology", "Advanced Cardiac Life Support (ACLS)", "Interventional Cardiology Certification"],
    languages: ["English", "Bengali", "Hindi"],
    consultationFee: "$200",
    workingHours: "Mon-Fri: 9:00 AM - 6:00 PM"
  });

  const stats = [
    { title: "Total Patients", value: "247", icon: User },
    { title: "Years Experience", value: "12", icon: Award },
    { title: "Rating", value: "4.9/5", icon: Star },
    { title: "Consultations", value: "1,456", icon: Stethoscope },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  const handleInputChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your professional information and availability</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Label htmlFor="availability" className="text-sm">Available</Label>
            <Switch
              id="availability"
              checked={isAvailable}
              onCheckedChange={setIsAvailable}
            />
          </div>
          <Button
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className="bg-primary hover:bg-primary/90"
          >
            {isEditing ? (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            ) : (
              <>
                <Edit className="mr-2 h-4 w-4" />
                Edit Profile
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="medical-card">
            <CardContent className="p-4 text-center">
              <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="medical-card">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your basic profile details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary/10 text-primary text-xl font-semibold">
                    {profile.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex items-center space-x-2">
                  <Badge 
                    className={`medical-badge ${isAvailable ? 'bg-success/10 text-success border-success/20' : 'bg-muted text-muted-foreground'}`}
                  >
                    {isAvailable ? 'Available' : 'Unavailable'}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="specialization">Specialization</Label>
                  <Input
                    id="specialization"
                    value={profile.specialization}
                    onChange={(e) => handleInputChange('specialization', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="license">Medical License</Label>
                  <Input
                    id="license"
                    value={profile.license}
                    onChange={(e) => handleInputChange('license', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input
                    id="experience"
                    value={profile.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="bio">Professional Bio</Label>
                <Textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  disabled={!isEditing}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="medical-card">
            <CardHeader>
              <CardTitle>Professional Details</CardTitle>
              <CardDescription>Education, certifications, and qualifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="education">Education</Label>
                <Textarea
                  id="education"
                  value={profile.education}
                  onChange={(e) => handleInputChange('education', e.target.value)}
                  disabled={!isEditing}
                  rows={2}
                />
              </div>

              <div>
                <Label>Certifications</Label>
                <div className="space-y-2 mt-2">
                  {profile.certifications.map((cert, index) => (
                    <div key={index} className="flex items-center p-2 bg-muted/50 rounded-lg">
                      <Award className="h-4 w-4 text-primary mr-2" />
                      <span className="text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Languages</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.languages.map((language, index) => (
                    <Badge key={index} variant="outline" className="medical-badge">
                      {language}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="medical-card">
            <CardHeader>
              <CardTitle>Availability Settings</CardTitle>
              <CardDescription>Manage your consultation hours and fees</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="workingHours">Working Hours</Label>
                <Input
                  id="workingHours"
                  value={profile.workingHours}
                  onChange={(e) => handleInputChange('workingHours', e.target.value)}
                  disabled={!isEditing}
                />
              </div>

              <div>
                <Label htmlFor="consultationFee">Consultation Fee</Label>
                <Input
                  id="consultationFee"
                  value={profile.consultationFee}
                  onChange={(e) => handleInputChange('consultationFee', e.target.value)}
                  disabled={!isEditing}
                />
              </div>

              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={profile.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="medical-card">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common profile tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Manage Schedule
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Star className="mr-2 h-4 w-4" />
                View Reviews
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock className="mr-2 h-4 w-4" />
                Time Off Requests
              </Button>
            </CardContent>
          </Card>

          <Card className="medical-card border-warning/20 bg-warning/5">
            <CardHeader>
              <CardTitle className="text-warning">Profile Completion</CardTitle>
              <CardDescription>Complete your profile for better visibility</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Profile Photo</span>
                  <span className="text-warning">Missing</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Certifications</span>
                  <span className="text-success">Complete</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Working Hours</span>
                  <span className="text-success">Complete</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 mt-3">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <p className="text-xs text-muted-foreground text-center">85% Complete</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}