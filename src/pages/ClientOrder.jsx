import React, { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react"; 
import cityLatLong from "../data/locationData";
import axios from "axios";


const ClientOrder =() => {

  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    email: "",
    state: "TamilNadu",
    city: "",
    vehicleType: "",
    duration: ""
  });

  const [machineData, setMachineData] = useState([]);
  const [qrValue, setQrValue] = useState("");
  const [qrdisplay,setqrdisplay]=useState("");
  // Fetch machine details JSON
  useEffect(() => {
    fetch("/data/machineData.json")
      .then((res) => res.json())
      .then((data) => setMachineData(data.vehicles))
      .catch((err) => console.error("Error fetching machine data", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedMachine = machineData.find(
      (m) => m.type === formData.vehicleType
    );

    const cityData =
      cityLatLong[formData.state]?.[formData.city] || { lat: "", long: "" };

    const qrData = {
      name:formData.username,
      email: formData.email,
      vehicleType: formData.vehicleType,
      vehicleId: selectedMachine?.vehicleId || "N/A",
      engineHoursPerDay: selectedMachine?.engineHoursPerDay || "N/A",
      idleHoursPerDay: selectedMachine?.idleHoursPerDay || "N/A",
      operatingDays: selectedMachine?.operatingDays || "N/A",
      lat: cityData.lat,
      long: cityData.long,
      checkin:formData.checkin,
      checkout:formData.checkout

    };

    setQrValue(JSON.stringify(qrData));
    setqrdisplay(qrData);
    
  };
  //   try {
  //   await axios.post("http://10.185.88.137:8081/api/equipment/save", qrValue);
  //   alert("Data sent to backend!");
  // } catch (err) {
  //   console.error("Error sending data to backend:", err);
  // }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Caterpillar Client Order</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input type="text" name="username" placeholder="Username" onChange={handleChange} className="border p-2 w-full" />
        <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} className="border p-2 w-full" />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} className="border p-2 w-full" />

        <select name="state" onChange={handleChange} className="border p-2 w-full">
          <option value="TamilNadu">Tamil Nadu</option>
        </select>

        <select name="city" onChange={handleChange} className="border p-2 w-full">
          <option value="">Select City</option>
          {Object.keys(cityLatLong["TamilNadu"]).map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
          <select
          name="workType"
          value={formData.workType}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          
          <option value="">Select Type of Work</option>
          <option value="Building">Building</option>
          <option value="Mining">Mining</option>
          <option value="Construction">Construction</option>
          <option value="Roadwork">Roadwork</option>
          <option value="Other">Other</option>
        </select>
        <select name="vehicleType" onChange={handleChange} className="border p-2 w-full">
          <option value="">Select Caterpillar Vehicle</option>
          {machineData.map((m) => (
            <option key={m.vehicleId} value={m.type}>{m.type}</option>
          ))}
        </select>
        <div className="flex flex-col w-[120px] place-content-center">
          <input onChange={handleChange} type="date" name="checkin" className=""/>
            <input onChange={handleChange} type="date" name="checkout"/>
        </div>
            
        <input type="text" name="duration" placeholder="Duration (days)" onChange={handleChange} className="border p-2 w-full" />

        <button type="submit" className="bg-yellow-600 text-white px-4 py-2 rounded">
          Generate QR Code
        </button>
      </form>

      {qrdisplay && (
        <div className="mt-6">
          <h3 className="font-bold mb-2">Your QR Code:</h3>
          <QRCodeCanvas  value={qrValue} size={200} />
        </div>
      )}
    </div>
  );
};

export default ClientOrder;
