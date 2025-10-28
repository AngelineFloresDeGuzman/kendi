

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Flower } from "lucide-react";
import Hero from "@/components/Hero";
import { Link } from "react-router-dom";


// Dummy data for upcoming appointments
const upcomingAppointments = [
  {
    id: 1,
      const [showBooking, setShowBooking] = useState(false);
      const [form, setForm] = useState({
        patientName: "",
        date: "",
        time: "",
        serviceType: "",
        aesthetician: "",
      });

      const handleBookNow = () => setShowBooking(true);
      const handleFormChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
      };
      const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate sending to aesthetician for confirmation
        alert("Appointment sent to aesthetician for confirmation!");
        setShowBooking(false);
        setForm({ patientName: "", date: "", time: "", serviceType: "", aesthetician: "" });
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
              <Button className="font-poppins bg-primary text-white shadow-lg hover:bg-primary/80" size="sm" onClick={handleBookNow}>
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

          {/* Show booking form or upcoming appointments */}
          {showBooking ? (
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-elegant p-8 mt-4">
              <h2 className="font-playfair text-2xl font-bold mb-6 text-center">Create Appointment</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-poppins mb-1">Patient Name</label>
                  <input
                    type="text"
                    name="patientName"
                    value={form.patientName}
                    onChange={handleFormChange}
                    placeholder="Select or enter patient name"
                    className="w-full border rounded-lg px-4 py-2 font-poppins focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block font-poppins mb-1">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleFormChange}
                      className="w-full border rounded-lg px-4 py-2 font-poppins focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block font-poppins mb-1">Time</label>
                    <input
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={handleFormChange}
                      className="w-full border rounded-lg px-4 py-2 font-poppins focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-poppins mb-1">Service Type</label>
                  <select
                    name="serviceType"
                    value={form.serviceType}
                    onChange={handleFormChange}
                    className="w-full border rounded-lg px-4 py-2 font-poppins focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">Select service</option>
                    <option value="IV Therapy">IV Therapy</option>
                    <option value="Facial Treatment">Facial Treatment</option>
                    <option value="Dental Cleaning">Dental Cleaning</option>
                  </select>
                </div>
                <div>
                  <label className="block font-poppins mb-1">Assigned Aesthetician</label>
                  <select
                    name="aesthetician"
                    value={form.aesthetician}
                    onChange={handleFormChange}
                    className="w-full border rounded-lg px-4 py-2 font-poppins focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">Select aesthetician</option>
                    <option value="Jane">Jane</option>
                    <option value="Mark">Mark</option>
                    <option value="Anna">Anna</option>
                  </select>
                </div>
                <Button type="submit" className="w-full font-poppins bg-primary text-white shadow-lg hover:bg-primary/80 mt-4">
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

    </div>
  );
}