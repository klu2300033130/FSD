import React, { useState } from 'react';

const FlightTicketBooking = () => {
  const [flightDetails, setFlightDetails] = useState({});
  const [formStep, setFormStep] = useState(1);

  const showAvailableFlights = () => {
    setFormStep(2);
  };

  const proceedToBooking = (flightName, departureTime, arrivalTime) => {
    setFlightDetails({ flightName, departureTime, arrivalTime });
    setFormStep(3);
  };

  const showTravelDetailsForm = () => {
    setFormStep(4);
  };

  const showPaymentForm = () => {
    setFormStep(5);
  };

  const processPayment = async () => {
    setFormStep(6);

    // Collecting email and flight details
    const email = document.getElementById("email")?.value;
    const name = document.getElementById("name")?.value;
    const from = document.getElementById("from")?.value;
    const to = document.getElementById("to")?.value;
    const date = document.getElementById("date")?.value;

    try {
      await fetch("http://localhost:5000/send-ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          travelDate: date,
          trainDetails: {
            ...flightDetails,
            from,
            to,
          },
        }),
      });
    } catch (error) {
      console.error("Failed to send email:", error);
    }
  };

  return (
    <div className="App">
      {/* Your existing styles and layout code go here */}

      {formStep === 4 && (
        <div className="container form-container">
          <h2 className="text-center mb-4">Flight Booking Details</h2>
          <form>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="from" className="form-label">From</label>
                <input type="text" className="form-control" id="from" placeholder="from" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="to" className="form-label">To</label>
                <select className="form-control" id="to" required>
                  <option value="">Select Destination</option>
                  <option>Mumbai</option>
                  <option>Bangalore</option>
                  <option>Chennai</option>
                  <option>Goa</option>
                  <option>Hyderabad</option>
                  <option>Kolkata</option>
                  <option>Dubai</option>
                  <option>Singapore</option>
                </select>
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="date" className="form-label">Flight Date</label>
                <input type="date" className="form-control" id="date" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="passengers" className="form-label">Passengers</label>
                <input type="number" className="form-control" id="passengers" placeholder="num of passengers" min="1" max="6" required />
              </div>
            </div>

            {/* ✅ Email Address Field Added */}
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input type="email" className="form-control" id="email" placeholder="e.g. user@example.com" required />
            </div>

            <div className="mb-3">
              <label htmlFor="contact" className="form-label">Contact Number</label>
              <input type="tel" className="form-control" id="contact" placeholder="contact number" required />
            </div>
            <div className="text-center">
              <button type="button" className="btn btn-success" onClick={showPaymentForm}>Proceed to Payment</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default FlightTicketBooking;
