
"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile: "",
    date_of_birth: "",
    gender: "",
    course: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);    
  const [maxDate, setMaxDate] = useState("");

useEffect(() => {
  setMaxDate(new Date().toISOString().split("T")[0]);
}, []);

  // Indian states and union territories
  const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
  ];

  // Popular cities grouped by state
  const stateCities: Record<string, string[]> = {
    "Tamil Nadu": [
      "Chennai",
      "Coimbatore",
      "Madurai",
      "Tiruchirappalli",
      "Tirunelveli",
      "Thoothukudi",
      "Nagercoil",
      "Salem",
      "Erode",
      "Vellore",
      "Thanjavur",
      "Dindigul",
      "Kanyakumari",
      "Tenkasi",
      "Virudhunagar",
      "Kanchipuram",
      "Tiruppur",
      "Karur",
      "Namakkal",
      "Sivakasi",
    ],
    Kerala: [
      "Thiruvananthapuram",
      "Kochi",
      "Kozhikode",
      "Thrissur",
      "Kollam",
      "Kannur",
      "Alappuzha",
      "Kottayam",
      "Palakkad",
      "Malappuram",
      "Kasaragod",
      "Pathanamthitta",
      "Idukki",
      "Wayanad",
    ],
    Karnataka: [
      "Bengaluru",
      "Mysuru",
      "Mangaluru",
      "Hubballi",
      "Belagavi",
      "Shivamogga",
      "Tumakuru",
      "Davangere",
      "Ballari",
      "Udupi",
    ],
    "Andhra Pradesh": [
      "Visakhapatnam",
      "Vijayawada",
      "Guntur",
      "Tirupati",
      "Nellore",
      "Kurnool",
      "Rajahmundry",
      "Kakinada",
      "Kadapa",
      "Anantapur",
    ],
    Telangana: [
      "Hyderabad",
      "Warangal",
      "Karimnagar",
      "Nizamabad",
      "Khammam",
      "Nalgonda",
      "Mahabubnagar",
    ],
    Maharashtra: [
      "Mumbai",
      "Pune",
      "Nagpur",
      "Nashik",
      "Thane",
      "Aurangabad",
      "Kolhapur",
      "Solapur",
    ],
    "Uttar Pradesh": [
      "Lucknow",
      "Kanpur",
      "Agra",
      "Varanasi",
      "Prayagraj",
      "Noida",
      "Ghaziabad",
      "Meerut",
    ],
    "West Bengal": [
      "Kolkata",
      "Howrah",
      "Durgapur",
      "Siliguri",
      "Asansol",
    ],
    Gujarat: [
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Gandhinagar",
      "Bhavnagar",
    ],
    Rajasthan: [
      "Jaipur",
      "Jodhpur",
      "Udaipur",
      "Kota",
      "Ajmer",
      "Bikaner",
    ],
    "Madhya Pradesh": [
      "Bhopal",
      "Indore",
      "Gwalior",
      "Jabalpur",
      "Ujjain",
    ],
    Delhi: [
      "New Delhi",
      "Delhi",
    ],
    Punjab: [
      "Ludhiana",
      "Amritsar",
      "Jalandhar",
      "Patiala",
      "Bathinda",
    ],
    Haryana: [
      "Gurugram",
      "Faridabad",
      "Panipat",
      "Ambala",
      "Karnal",
    ],
    Bihar: [
      "Patna",
      "Gaya",
      "Bhagalpur",
      "Muzaffarpur",
    ],
    Odisha: [
      "Bhubaneswar",
      "Cuttack",
      "Rourkela",
      "Puri",
    ],
    Assam: [
      "Guwahati",
      "Dibrugarh",
      "Silchar",
      "Jorhat",
    ],
    Goa: [
      "Panaji",
      "Margao",
      "Vasco da Gama",
    ],
    Chhattisgarh: [
      "Raipur",
      "Bhilai",
      "Bilaspur",
      "Korba",
    ],
    Jharkhand: [
      "Ranchi",
      "Jamshedpur",
      "Dhanbad",
      "Bokaro",
    ],
    Uttarakhand: [
      "Dehradun",
      "Haridwar",
      "Roorkee",
      "Haldwani",
    ],
    "Himachal Pradesh": [
      "Shimla",
      "Dharamshala",
      "Mandi",
      "Solan",
    ],
    Puducherry: [
      "Puducherry",
      "Karaikal",
      "Mahe",
      "Yanam",
    ],
  };

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  
async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setLoading(true);
  setMessage("Registering student...");

  try {
   const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/students`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail
          ? typeof data.detail === "string"
            ? data.detail
            : JSON.stringify(data.detail)
          : "Registration failed."
      );
    }

    setMessage("Student registered successfully!");

    setForm({
      first_name: "",
      last_name: "",
      email: "",
      mobile: "",
      date_of_birth: "",
      gender: "",
      course: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });
  } catch (error) {
    setMessage(
      error instanceof Error
        ? error.message
        : "Unable to connect to the backend."
    );
  } finally {
    setLoading(false);
  }
}


  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-700";

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

        {/* Header */}
        <header className="bg-slate-900 px-6 py-8 text-white sm:px-10">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold">
              S
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                Student Portal
              </p>

              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                Student Registration
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-300">
            Complete the registration form below with your personal and
            academic details. Please ensure that all information is accurate.
          </p>
        </header>

        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-9 px-6 py-8 sm:px-10"
        >

          {/* Personal Information */}
          <section>
            <div className="mb-6 border-b border-slate-200 pb-3">
              <h2 className="text-lg font-bold text-slate-900">
                Personal Information
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Enter your basic personal details.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>First Name *</label>
                <input
                  className={inputClass}
                  name="first_name"
                  placeholder="Enter first name"
                  value={form.first_name}
                  onChange={handleChange}
                  required
                  minLength={2}
                />
              </div>

              <div>
                <label className={labelClass}>Last Name *</label>
                <input
                  className={inputClass}
                  name="last_name"
                  placeholder="Enter last name"
                  value={form.last_name}
                  onChange={handleChange}
                  required
                  minLength={1}
                />
              </div>

              <div>
                <label className={labelClass}>Email Address *</label>
                <input
                  className={inputClass}
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Mobile Number *</label>
                <input
                  className={inputClass}
                  type="tel"
                  name="mobile"
                  placeholder="Enter 10-digit mobile number"
                  value={form.mobile}
                  onChange={handleChange}
                  required
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                />
              </div>

              <div>
                <label className={labelClass}>Date of Birth *</label>
                <input
                  className={inputClass}
                  type="date"
                  name="date_of_birth"
                  value={form.date_of_birth}
                  onChange={handleChange}
                  required
                  max={maxDate}
                />
              </div>

              <div>
                <label className={labelClass}>Gender *</label>
                <select
                  className={inputClass}
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Course *</label>
                <select
                  className={inputClass}
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select course</option>
                  <option>BE</option>
                  <option>BCA</option>
                  <option>BSc</option>
                  <option>BCom</option>
                  <option>MCA</option>
                  <option>MBA</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Full Address *</label>
                <textarea
                  className={inputClass}
                  name="address"
                  placeholder="Enter your complete residential address"
                  value={form.address}
                  onChange={handleChange}
                  required
                  minLength={10}
                  rows={3}
                />
              </div>

            </div>
          </section>

          {/* Address Information */}
          <section>
            <div className="mb-6 border-b border-slate-200 pb-3">
              <h2 className="text-lg font-bold text-slate-900">
                Address Information
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Provide your current location details.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              {/* State with autocomplete */}
              <div>
                <label className={labelClass}>State *</label>
                <input
                  className={inputClass}
                  list="state-options"
                  name="state"
                  placeholder="Type or select state"
                  value={form.state}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      state: e.target.value,
                      city: "",
                    });
                  }}
                  autoComplete="off"
                  required
                />

                <datalist id="state-options">
                  {states.map((state) => (
                    <option key={state} value={state} />
                  ))}
                </datalist>
              </div>

              {/* City with autocomplete */}
              <div>
                <label className={labelClass}>City *</label>
                <input
                  className={inputClass}
                  list="city-options"
                  name="city"
                  placeholder="Type or select city"
                  value={form.city}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />

                <datalist id="city-options">
                  {(stateCities[form.state] || []).map((city) => (
                    <option key={city} value={city} />
                  ))}
                </datalist>

                <p className="mt-1 text-xs text-slate-400">
                  Select a state first to see city suggestions.
                  You can also enter a city manually.
                </p>
              </div>

              {/* Pincode */}
              <div>
                <label className={labelClass}>Pincode *</label>
                <input
                  className={inputClass}
                  name="pincode"
                  placeholder="Enter 6-digit pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{6}"
                  maxLength={6}
                />
              </div>

            </div>
          </section>

          {/* Submit Button */}
          <div className="border-t border-slate-200 pt-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              {loading ? "Please wait..." : "Register Student"}
            </button>

            {message && (
              <p className="mt-4 rounded-lg bg-blue-50 px-4 py-3 text-center text-sm font-medium text-blue-700">
                {message}
              </p>
            )}

            <p className="mt-5 text-center text-xs text-slate-400">
              Student Registration System
            </p>
          </div>

        </form>
      </div>
    </main>
  );
}