import React, { useState } from "react";
import LocationPicker from "./Citizen/LocationPicker";
import FileUpload from "./Citizen/FileUpload";

export default function Preview() {
  const [point, setPoint] = useState(null);
  return (
    <main className="min-h-screen bg-slate-100 text-slate-800">
      <header className="bg-[#123358] text-white">
        <div className="max-w-5xl mx-auto p-6 flex items-center gap-3">
          <img width="46" height="46" src="/logo192.png" alt="" />
          <h1 className="text-2xl font-bold">Complaint <span className="text-teal-300">ChainLK</span></h1>
          <span className="ml-auto text-xs font-bold tracking-widest text-amber-300">PREVIEW</span>
        </div>
      </header>
      <section className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold">Report a local issue</h2>
        <p className="mt-3 mb-7 text-slate-600">Try placing a pin and adding photos. Your draft stays in this tab and clears on refresh. Accounts and submission are offline.</p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold text-lg mb-3">Where is the issue?</h3>
            <LocationPicker onPick={setPoint} selectedLocation={point} zoom={7} />
            <p aria-live="polite" className="text-sm text-teal-800">
              {point ? point.lat.toFixed(5) + ", " + point.lng.toFixed(5) : "Select a point on the map."}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <label htmlFor="issue" className="font-semibold text-lg">What happened?</label>
            <textarea id="issue" rows="3" className="block w-full border rounded-md p-3 my-3" placeholder="Describe the issue, such as a pothole near a bus stop." />
            <FileUpload />
          </div>
        </div>
      </section>
    </main>
  );
}
