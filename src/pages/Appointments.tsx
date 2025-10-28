import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, Clock, Plus, Search, Filter } from "lucide-react";
import { toast } from "sonner";

export default function Appointments() {
  const [filterStatus, setFilterStatus] = useState("today");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  const appointments = [
    {
      id: "APT-001",
      patient: "Angela Cruz",
      date: "Oct 28, 2025",
      time: "10:00 AM",
      service: "Facial Rejuvenation",
      aesthetician: "Dr. M. Dela Cruz",
      status: "Confirmed"
    },
    {
      id: "APT-002",
      patient: "Maria Santos",
      date: "Oct 28, 2025",
      time: "11:30 AM",
      service: "Gluta Drip",
      aesthetician: "Dr. J. Reyes",
      status: "Confirmed"
    },
    {
      id: "APT-003",
      patient: "John Reyes",
      date: "Oct 28, 2025",
      time: "2:00 PM",
      service: "Slimming Treatment",
      aesthetician: "Dr. M. Dela Cruz",
      status: "Pending"
    },
    {
      id: "APT-004",
      patient: "Sofia Garcia",
      date: "Oct 28, 2025",
      time: "9:00 AM",
      service: "Body Contouring",
      aesthetician: "Dr. A. Santos",
      status: "Confirmed"
    },
    {
      id: "APT-005",
      patient: "Luis Hernandez",
      date: "Oct 29, 2025",
      time: "1:00 PM",
      service: "Facial Treatment",
      aesthetician: "Dr. M. Dela Cruz",
      status: "Completed"
    }
  ];

  const handleNewAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Appointment created successfully!");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Completed":
        return "bg-blue-100 text-blue-700";
      case "Canceled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Filter appointments based on filterStatus
  const filteredAppointments = appointments.filter((apt) => {
    if (filterStatus === "today") {
      // Show appointments for today
      return apt.date === "Oct 28, 2025";
    }
    if (filterStatus === "week") {
      // Show appointments for this week (Oct 27 - Nov 2, 2025 for example)
      return ["Oct 27, 2025", "Oct 28, 2025", "Oct 29, 2025", "Oct 30, 2025", "Oct 31, 2025", "Nov 1, 2025", "Nov 2, 2025"].includes(apt.date);
    }
    if (filterStatus === "month") {
      // Show appointments for October 2025
      return apt.date.includes("Oct");
    }
    if (filterStatus === "year") {
      // Show appointments for 2025
      return apt.date.includes("2025");
    }
    return true;
  });

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-playfair text-4xl font-bold text-foreground mb-2">Appointments</h1>
            <p className="font-poppins text-muted-foreground">Manage your clinic appointments</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="font-poppins bg-primary text-white shadow-elegant hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                New Appointment
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="font-playfair text-2xl">Create Appointment</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleNewAppointment} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="patient" className="font-poppins">Patient Name</Label>
                  <Input id="patient" placeholder="Select or enter patient name" className="font-poppins" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="font-poppins">Date</Label>
                    <Input id="date" type="date" className="font-poppins" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="font-poppins">Time</Label>
                    <Input id="time" type="time" className="font-poppins" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service" className="font-poppins">Service Type</Label>
                  <Select>
                    <SelectTrigger id="service">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="facial">Facial Rejuvenation</SelectItem>
                      <SelectItem value="slimming">Slimming Treatment</SelectItem>
                      <SelectItem value="drip">Gluta Drip</SelectItem>
                      <SelectItem value="contouring">Body Contouring</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="aesthetician" className="font-poppins">Assigned Aesthetician</Label>
                  <Select>
                    <SelectTrigger id="aesthetician">
                      <SelectValue placeholder="Select aesthetician" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dela-cruz">Dr. M. Dela Cruz</SelectItem>
                      <SelectItem value="reyes">Dr. J. Reyes</SelectItem>
                      <SelectItem value="santos">Dr. A. Santos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" className="w-full font-poppins bg-primary text-white hover:bg-primary/90">
                  Create Appointment
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-elegant">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search appointments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 font-poppins"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Appointments List - Refactored for Today filter to match Dashboard */}
        <div className="space-y-2">
          {filteredAppointments.map((apt) => (
            <div
              key={apt.id}
              className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors gap-2"
            >
              <div className="flex-1">
                <p className="font-poppins font-semibold text-lg text-foreground mb-1">{apt.patient}</p>
                <p className="font-poppins text-sm text-muted-foreground mb-1">{apt.service}</p>
                <div className="flex flex-wrap gap-4 mb-1">
                  <span className="font-poppins text-xs text-foreground">{apt.time}</span>
                  <span className="font-poppins text-xs text-foreground">30 min</span>
                  <span className={`font-poppins text-xs px-2 py-1 rounded ${apt.status === "Confirmed" ? "bg-green-200 text-green-800" : apt.status === "Pending" ? "bg-yellow-200 text-yellow-800" : apt.status === "Completed" ? "bg-blue-200 text-blue-800" : "bg-gray-200 text-gray-800"}`}>{apt.status.toLowerCase()}</span>
                </div>
              </div>
              <div className="flex items-center justify-end">
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="bg-primary text-white px-4 py-1 rounded font-poppins text-xs hover:bg-primary/80 transition" onClick={() => setSelectedRecord(apt)}>
                      View Record
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="font-playfair text-2xl">Patient Details</DialogTitle>
                    </DialogHeader>
                    {selectedRecord && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="font-poppins text-sm text-muted-foreground">Full Name</p>
                            <p className="font-poppins font-medium">{selectedRecord.patient}</p>
                          </div>
                          <div>
                            <p className="font-poppins text-sm text-muted-foreground">Service</p>
                            <p className="font-poppins font-medium">{selectedRecord.service}</p>
                          </div>
                          <div>
                            <p className="font-poppins text-sm text-muted-foreground">Date</p>
                            <p className="font-poppins font-medium">{selectedRecord.date}</p>
                          </div>
                          <div>
                            <p className="font-poppins text-sm text-muted-foreground">Time</p>
                            <p className="font-poppins font-medium">{selectedRecord.time}</p>
                          </div>
                          <div>
                            <p className="font-poppins text-sm text-muted-foreground">Aesthetician</p>
                            <p className="font-poppins font-medium">{selectedRecord.aesthetician}</p>
                          </div>
                          <div>
                            <p className="font-poppins text-sm text-muted-foreground">Status</p>
                            <span className={`px-3 py-1 rounded-full text-xs font-poppins font-medium ${getStatusColor(selectedRecord.status)}`}>{selectedRecord.status}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
