import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, FileText, BarChart3, User, LogOut, Menu, X } from "lucide-react";
import logo from "@/assets/kendi-logo.png";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  const menuItems = [
    { icon: BarChart3, label: "Dashboard", path: "/dashboard" },
    { icon: Calendar, label: "Appointments", path: "/appointments" },
    { icon: Users, label: "Patients", path: "/patients" },
    { icon: FileText, label: "Prescriptions", path: "/prescriptions" },
    { icon: BarChart3, label: "Reports", path: "/reports" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  const stats = [
  { title: "Total Patients", value: "485", change: "+12%", color: "bg-gradient-rose" },
  { title: "Today's Appointments", value: "18", change: "+3", color: "bg-gradient-gold" },
  { title: "Revenue (Monthly)", value: "₱125,000", change: "+8%", color: "bg-primary" },
  ];

  const upcomingAppointments = [
    { patient: "Angela Cruz", time: "10:00 AM", service: "Facial Rejuvenation", status: "Confirmed" },
    { patient: "Maria Santos", time: "11:30 AM", service: "Gluta Drip", status: "Confirmed" },
    { patient: "John Reyes", time: "2:00 PM", service: "Slimming Treatment", status: "Pending" },
    { patient: "Sofia Garcia", time: "3:30 PM", service: "Body Contouring", status: "Confirmed" },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="font-playfair text-5xl font-bold text-foreground mb-4">
            Welcome back, Dr. M. Dela Cruz!
          </h1>
          <p className="font-poppins text-muted-foreground">Welcome to your clinic dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-elegant hover:shadow-gold transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-poppins text-sm text-muted-foreground">{stat.title}</p>
                  <span className={`text-xs font-poppins px-2 py-1 rounded ${stat.color} text-white`}>
                    {stat.change}
                  </span>
                </div>
                <p className="font-playfair text-3xl font-bold text-foreground">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Widget */}
          <Card className="lg:col-span-2 shadow-elegant" style={{maxHeight: '800px', overflowY: 'auto'}}>
            <CardHeader>
              <CardTitle className="font-playfair">Today's Appointments</CardTitle>
              <div className="grid grid-cols-3 gap-4 mt-4">
                <Card className="bg-green-100 text-green-800 shadow-none border-none">
                  <CardContent className="flex flex-col items-center py-2">
                    <span className="font-poppins text-xs mb-1">Confirmed</span>
                    <span className="font-bold text-lg">{upcomingAppointments.filter(a => a.status === "Confirmed").length}</span>
                  </CardContent>
                </Card>
                <Card className="bg-yellow-100 text-yellow-800 shadow-none border-none">
                  <CardContent className="flex flex-col items-center py-2">
                    <span className="font-poppins text-xs mb-1">Pending</span>
                    <span className="font-bold text-lg">{upcomingAppointments.filter(a => a.status === "Pending").length}</span>
                  </CardContent>
                </Card>
                <Card className="bg-blue-100 text-blue-800 shadow-none border-none">
                  <CardContent className="flex flex-col items-center py-2">
                    <span className="font-poppins text-xs mb-1">Completed</span>
                    <span className="font-bold text-lg">0</span>
                  </CardContent>
                </Card>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {/* Recent Appointments Section */}
                <h3 className="font-poppins text-base font-semibold mt-6 mb-2">Recent Appointments</h3>
                {upcomingAppointments.map((apt, index) => (
                  <div
                    key={index}
                    className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors gap-2"
                  >
                    <div className="flex-1">
                      <p className="font-poppins font-semibold text-lg text-foreground mb-1">{apt.patient}</p>
                      <p className="font-poppins text-sm text-muted-foreground mb-1">{apt.service}</p>
                      <div className="flex flex-wrap gap-4 mb-1">
                        <span className="font-poppins text-xs text-foreground">{apt.time}</span>
                        <span className="font-poppins text-xs text-foreground">{apt.duration || "30 min"}</span>
                        <span className={`font-poppins text-xs px-2 py-1 rounded ${apt.status === "Confirmed" ? "bg-green-200 text-green-800" : apt.status === "Pending" ? "bg-yellow-200 text-yellow-800" : "bg-blue-200 text-blue-800"}`}>{apt.status.toLowerCase()}</span>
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
                                  <p className="font-poppins text-sm text-muted-foreground">Time</p>
                                  <p className="font-poppins font-medium">{selectedRecord.time}</p>
                                </div>
                                <div>
                                  <p className="font-poppins text-sm text-muted-foreground">Duration</p>
                                  <p className="font-poppins font-medium">{selectedRecord.duration || "30 min"}</p>
                                </div>
                                <div>
                                  <p className="font-poppins text-sm text-muted-foreground">Status</p>
                                  <span className={`font-poppins text-xs px-2 py-1 rounded ${selectedRecord.status === "Confirmed" ? "bg-green-200 text-green-800" : selectedRecord.status === "Pending" ? "bg-yellow-200 text-yellow-800" : "bg-blue-200 text-blue-800"}`}>{selectedRecord.status}</span>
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
              <div className="mt-4">
                <Link to="/appointments">
                  <Button className="w-full font-poppins bg-primary text-white shadow-lg hover:bg-primary/80 transition">
                    View All Appointments
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="font-playfair">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/appointments">
                <Button variant="outline" className="w-full justify-start font-poppins">
                  <Calendar className="mr-2 h-4 w-4" />
                  New Appointment
                </Button>
              </Link>
              <Link to="/patients">
                <Button variant="outline" className="w-full justify-start font-poppins">
                  <Users className="mr-2 h-4 w-4" />
                  Add Patient
                </Button>
              </Link>
              <Link to="/prescriptions">
                <Button variant="outline" className="w-full justify-start font-poppins">
                  <FileText className="mr-2 h-4 w-4" />
                  Create Prescription
                </Button>
              </Link>
              <Link to="/reports">
                <Button variant="outline" className="w-full justify-start font-poppins">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Generate Report
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
