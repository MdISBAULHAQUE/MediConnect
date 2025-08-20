import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, Calendar, User } from "lucide-react";

export function PatientRecords() {
  const records = [
    { id: 1, type: "Blood Test", date: "Dec 15, 2024", doctor: "Dr. Sarah Wilson", result: "Normal", status: "completed" },
    { id: 2, type: "X-Ray", date: "Dec 10, 2024", doctor: "Dr. Michael Chen", result: "Clear", status: "completed" },
    { id: 3, type: "Prescription", date: "Dec 5, 2024", doctor: "Dr. Emma Davis", result: "Active", status: "active" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Medical Records</h1>
        <p className="text-muted-foreground mt-1">View and manage your medical history</p>
      </div>

      <div className="grid gap-4">
        {records.map((record) => (
          <Card key={record.id} className="medical-card">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <FileText className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold">{record.type}</h3>
                    <p className="text-sm text-muted-foreground">{record.doctor} • {record.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="medical-badge">{record.status}</Badge>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}