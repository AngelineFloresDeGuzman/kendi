
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Flower } from "lucide-react";
import Hero from "@/components/Hero";
import { Link } from "react-router-dom";


export default function ClientDashboard() {
  // Dummy data for upcoming appointments
  const upcomingAppointments = [
    {
      id: 1,
      service: "IV Therapy",
      date: "Nov 2, 2025",
      time: "10:00 AM",
      duration: "1 hr",
      status: "Confirmed",
      branch: "Baliuag Branch",
    },
    {
      id: 2,
      service: "Facial Treatment",
      date: "Nov 5, 2025",
      time: "2:00 PM",
      duration: "1 hr",
      status: "Pending",
      branch: "San Rafael Branch",
    },
  ];

  const [showBookingForm, setShowBookingForm] = useState(false);
  // Form state
  const [form, setForm] = useState({
    patientName: "",
    date: "",
    time: "",
    serviceType: "",
    aesthetician: "",
  });

  const handleBookNowClick = () => setShowBookingForm(true);
  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreateAppointment = (e) => {
    e.preventDefault();
    // Simulate sending booking to aesthetician for confirmation
    // You can add notification logic here
  setShowBookingForm(false);
  };

  return (
    <div className="container mx-auto py-8">
      {/* Hero Section with background */}
      <Hero ctaTo="/register" ctaText="Book Appointment" />

      {/* Welcome message below hero */}
      <div className="mb-8 text-center">
        <h1 className="font-playfair text-4xl font-bold text-foreground mb-2">
          Welcome back, Angela!
        </h1>
        <p className="font-poppins text-muted-foreground">
          Here's your wellness journey overview
        </p>
      </div>

      {/* Daily Wellness Tip - moved after greeting */}
      <Card className="shadow-elegant mb-6 bg-gradient-soft-pink border-0">
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <div className="h-12 w-12 rounded-full bg-gradient-rose flex items-center justify-center">
              <Flower className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-playfair text-lg font-semibold text-foreground">Daily Wellness Tip</h3>
              <p className="font-poppins text-muted-foreground">
                Stay hydrated! Drink at least 8 glasses of water today to keep your skin glowing and your body energized.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Book Appointment Card */}
        <div className="bg-white rounded-xl shadow-elegant p-6 flex flex-col items-center text-center hover:shadow-gold transition-all">
          <div className="h-14 w-14 rounded-full bg-gradient-rose flex items-center justify-center mb-4">
            <Calendar className="h-8 w-8 text-white" />
          </div>
          <h2 className="font-playfair text-xl font-bold mb-2">Book Appointment</h2>
          <p className="font-poppins text-muted-foreground mb-4">Schedule your next dental visit</p>
          <Button className="font-poppins bg-primary text-white shadow-lg hover:bg-primary/80" size="sm" onClick={handleBookNowClick}>
            Book Now
          </Button>
        </div>
        {/* Medical Records Card */}
        <div className="bg-white rounded-xl shadow-elegant p-6 flex flex-col items-center text-center hover:shadow-gold transition-all">
          <div className="h-14 w-14 rounded-full bg-gradient-rose flex items-center justify-center mb-4">
            <Calendar className="h-8 w-8 text-white" />
          </div>
          <h2 className="font-playfair text-xl font-bold mb-2">Medical Records</h2>
          <p className="font-poppins text-muted-foreground mb-4">View your treatment history</p>
          <Link to="/medical-records">
            <Button className="font-poppins bg-primary text-white shadow-lg hover:bg-primary/80" size="sm">
              View Records
            </Button>
          </Link>
        </div>
        {/* E-Prescriptions Card */}
        <div className="bg-white rounded-xl shadow-elegant p-6 flex flex-col items-center text-center hover:shadow-gold transition-all">
          <div className="h-14 w-14 rounded-full bg-gradient-rose flex items-center justify-center mb-4">
            <Calendar className="h-8 w-8 text-white" />
          </div>
          <h2 className="font-playfair text-xl font-bold mb-2">E-Prescriptions</h2>
          <p className="font-poppins text-muted-foreground mb-4">Access your medications</p>
          <Link to="/prescriptions">
            <Button className="font-poppins bg-primary text-white shadow-lg hover:bg-primary/80" size="sm">
              View Prescriptions
            </Button>
          </Link>
        </div>
      </div>

      {/* Show booking form if Book Now is clicked, else show Upcoming Appointments */}
      {showBookingForm ? (
        <div className="flex justify-center">
          <form className="bg-[#f8ede7] rounded-2xl shadow-lg p-8 w-full max-w-md" onSubmit={handleCreateAppointment}>
            <h2 className="font-playfair text-2xl font-bold mb-6 text-center">Create Appointment</h2>
            <div className="mb-4">
              <label className="block font-poppins text-lg mb-2">Patient Name</label>
              <input
                type="text"
                name="patientName"
                value={form.patientName}
                onChange={handleFormChange}
                placeholder="Select or enter patient name"
                className="w-full px-4 py-2 rounded-lg border border-[#cbb8a9] bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <label className="block font-poppins text-lg mb-2">Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleFormChange}
                  className="w-full px-4 py-2 rounded-lg border border-[#cbb8a9] bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div className="flex-1">
                <label className="block font-poppins text-lg mb-2">Time</label>
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleFormChange}
                  className="w-full px-4 py-2 rounded-lg border border-[#cbb8a9] bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-poppins text-lg mb-2">Service Type</label>
              <select
                name="serviceType"
                value={form.serviceType}
                onChange={handleFormChange}
                className="w-full px-4 py-2 rounded-lg border border-[#cbb8a9] bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Select service</option>
                <option value="IV Therapy">IV Therapy</option>
                <option value="Facial Treatment">Facial Treatment</option>
                <option value="Dental Cleaning">Dental Cleaning</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block font-poppins text-lg mb-2">Assigned Aesthetician</label>
              <select
                name="aesthetician"
                value={form.aesthetician}
                onChange={handleFormChange}
                className="w-full px-4 py-2 rounded-lg border border-[#cbb8a9] bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Select aesthetician</option>
                <option value="Anna">Anna</option>
                <option value="Belle">Belle</option>
                <option value="Cathy">Cathy</option>
              </select>
            </div>
            <Button type="submit" className="w-full font-poppins text-lg bg-[#cbb8a9] text-white rounded-lg py-3 shadow-md hover:bg-primary/80 transition-all">
              Create Appointment
            </Button>
          </form>
        </div>
      ) : (
        <Card className="shadow-elegant mb-8">
          <CardHeader>
            <CardTitle className="font-playfair">Upcoming Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((apt) => (
                <div key={apt.id} className="flex items-center justify-between p-4 rounded-lg border border-primary bg-primary/10 hover:bg-primary/20 hover:shadow-md transition-all duration-300 cursor-pointer">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-rose flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-poppins font-medium text-foreground">{apt.service}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="font-poppins text-xs text-muted-foreground">{apt.date}</span>
                          <span className="font-poppins text-xs text-muted-foreground">{apt.time}</span>
                          <span className="font-poppins text-xs text-muted-foreground">{apt.duration}</span>
                          <span className={`font-poppins text-xs px-2 py-1 rounded ${apt.status === "Confirmed" ? "bg-green-200 text-green-800" : apt.status === "Pending" ? "bg-yellow-200 text-yellow-800" : "bg-blue-200 text-blue-800"}`}>{apt.status}</span>
                        </div>
                        <span className="font-poppins text-xs text-muted-foreground">{apt.branch}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}