import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileText, Search, Plus, User, Calendar, Pill, Bot, Send } from "lucide-react";

export function DoctorPrescriptions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [symptoms, setSymptoms] = useState("");

  const prescriptions = {
    recent: [
      {
        id: 1,
        patient: "Sarah Johnson",
        medication: "Lisinopril 10mg",
        dosage: "Once daily",
        duration: "30 days",
        date: "Dec 18, 2024",
        condition: "Hypertension",
        status: "active",
        notes: "Monitor blood pressure weekly"
      },
      {
        id: 2,
        patient: "Michael Chen",
        medication: "Metformin 500mg",
        dosage: "Twice daily with meals",
        duration: "90 days",
        date: "Dec 17, 2024",
        condition: "Type 2 Diabetes",
        status: "active",
        notes: "Check blood glucose levels"
      },
      {
        id: 3,
        patient: "Emma Davis",
        medication: "Albuterol Inhaler",
        dosage: "2 puffs as needed",
        duration: "60 days",
        date: "Dec 16, 2024",
        condition: "Asthma",
        status: "active",
        notes: "Use before exercise or when needed"
      }
    ],
    pending: [
      {
        id: 4,
        patient: "James Wilson",
        medication: "Atorvastatin 20mg",
        dosage: "Once daily at bedtime",
        duration: "30 days",
        date: "Dec 19, 2024",
        condition: "High Cholesterol",
        status: "pending",
        notes: "Liver function tests in 6 weeks"
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success/10 text-success border-success/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      case 'expired': return 'bg-muted text-muted-foreground border-muted';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const generateAISuggestion = () => {
    if (!symptoms.trim()) return;
    
    // Simulate AI response based on symptoms
    const suggestions = {
      "headache": "Based on the symptoms, consider: 1) Ibuprofen 400mg every 6-8 hours for pain relief 2) Rule out migraine triggers 3) Monitor blood pressure 4) Consider neurological evaluation if persistent",
      "fever": "Recommended approach: 1) Acetaminophen 650mg every 6 hours 2) Increase fluid intake 3) Monitor temperature 4) Consider antibiotic if bacterial infection suspected",
      "cough": "Treatment suggestions: 1) Dextromethorphan 15mg every 4 hours 2) Honey and warm liquids 3) Rule out pneumonia with chest X-ray 4) Consider inhaled bronchodilator if wheezing present"
    };

    const lowerSymptoms = symptoms.toLowerCase();
    let suggestion = "Based on the symptoms provided, I recommend: 1) Complete physical examination 2) Consider relevant laboratory tests 3) Monitor patient response 4) Follow up in 1-2 weeks";

    for (const [key, value] of Object.entries(suggestions)) {
      if (lowerSymptoms.includes(key)) {
        suggestion = value;
        break;
      }
    }

    setAiSuggestion(suggestion);
  };

  const PrescriptionCard = ({ prescription }: { prescription: any }) => (
    <Card className="medical-card hover:shadow-lg transition-shadow">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary/10 text-primary">
                {getInitials(prescription.patient)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-foreground">{prescription.patient}</h3>
              <p className="text-sm text-muted-foreground">{prescription.condition}</p>
            </div>
          </div>
          <Badge className={`medical-badge ${getStatusColor(prescription.status)}`}>
            {prescription.status}
          </Badge>
        </div>

        <div className="bg-primary/5 p-3 rounded-lg mb-3">
          <h4 className="font-medium text-foreground flex items-center">
            <Pill className="h-4 w-4 mr-2 text-primary" />
            {prescription.medication}
          </h4>
          <p className="text-sm text-muted-foreground mt-1">
            {prescription.dosage} • {prescription.duration}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center text-muted-foreground">
            <Calendar className="h-4 w-4 mr-2" />
            Prescribed on {prescription.date}
          </div>
          <p className="text-muted-foreground">{prescription.notes}</p>
        </div>

        <div className="flex space-x-2 mt-4">
          <Button size="sm" variant="outline" className="flex-1">
            View Details
          </Button>
          <Button size="sm" className="flex-1">
            Refill
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Prescriptions</h1>
          <p className="text-muted-foreground mt-1">Manage prescriptions and get AI-powered suggestions</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              New Prescription
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Prescription</DialogTitle>
              <DialogDescription>
                Fill out the prescription details or use AI assistance
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patient">Patient</Label>
                  <Input id="patient" placeholder="Select patient..." />
                </div>
                <div>
                  <Label htmlFor="condition">Condition</Label>
                  <Input id="condition" placeholder="Enter condition..." />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="medication">Medication</Label>
                  <Input id="medication" placeholder="Enter medication..." />
                </div>
                <div>
                  <Label htmlFor="dosage">Dosage</Label>
                  <Input id="dosage" placeholder="Enter dosage..." />
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Additional instructions..." />
              </div>

              <div className="flex space-x-2">
                <Button className="flex-1">Create Prescription</Button>
                <Button type="button" variant="outline">Cancel</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* AI Assistant Card */}
      <Card className="medical-card border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center text-primary">
            <Bot className="mr-2 h-5 w-5" />
            AI Prescription Assistant
          </CardTitle>
          <CardDescription>
            Describe patient symptoms to get AI-powered prescription suggestions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="symptoms">Patient Symptoms</Label>
            <Textarea
              id="symptoms"
              placeholder="Describe the patient's symptoms, medical history, and current condition..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          
          <Button onClick={generateAISuggestion} className="w-full">
            <Send className="mr-2 h-4 w-4" />
            Get AI Suggestions
          </Button>

          {aiSuggestion && (
            <div className="p-4 bg-background rounded-lg border border-primary/20">
              <h4 className="font-medium text-foreground mb-2">AI Recommendation:</h4>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{aiSuggestion}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Search */}
      <Card className="medical-card">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search prescriptions by patient or medication..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Prescriptions Tabs */}
      <Tabs defaultValue="recent" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="recent">Recent ({prescriptions.recent.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({prescriptions.pending.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="recent" className="space-y-4">
          <div className="grid gap-4">
            {prescriptions.recent.map((prescription) => (
              <PrescriptionCard key={prescription.id} prescription={prescription} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <div className="grid gap-4">
            {prescriptions.pending.map((prescription) => (
              <PrescriptionCard key={prescription.id} prescription={prescription} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{prescriptions.recent.length}</div>
            <p className="text-sm text-muted-foreground">Recent Prescriptions</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-warning">{prescriptions.pending.length}</div>
            <p className="text-sm text-muted-foreground">Pending Approval</p>
          </CardContent>
        </Card>
        <Card className="medical-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-success">
              {prescriptions.recent.filter(p => p.status === 'active').length}
            </div>
            <p className="text-sm text-muted-foreground">Active</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}