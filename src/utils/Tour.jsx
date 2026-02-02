import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import React from "react";

// export default function Popup() {
//   // State for selections
//   const [selectedDate, setSelectedDate] = useState(null);
//   const [selectedTime, setSelectedTime] = useState(null);
//   const [selectedBranch, setSelectedBranch] = useState(null);

//   // State for form inputs
//   const [formData, setFormData] = useState({
//     parent_name: "",
//     student_name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });

//   // State for API response/error handling
//   const [responseMessage, setResponseMessage] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   // Branch email mapping
//   const branchEmails = {
//     "THS Mahanagar senior": "tenderheartssr@gmail.com",
//     "THS Mahanagar junior": "tenderheartsjr@gmail.com",
//     "THS international (kursi Road)": "tenderheartskrd@gmail.com",
//     "THS jankipuram": "thsjkp@gmail.com",
//   };

//   const getNextThreeDays = () => {
//     const days = [];
//     const options = { weekday: "long", month: "long", day: "numeric" };
//     for (let i = 1; i <= 3; i++) {
//       const date = new Date();
//       date.setDate(date.getDate() + i);
//       days.push({
//         label: date.toLocaleDateString("en-US", options),
//         value: date.toISOString().split("T")[0],
//       });
//     }
//     return days;
//   };

//   const dates = getNextThreeDays();
//   const timeSlots = [
//     "10:00am - 10:30am",
//     "10:30am - 11:00pm",
//     "11:00pm - 11:30pm",
//     "11:30pm - 12:00pm",
//     "12:00pm - 12:30pm",
//     "12:30pm - 01:00pm",
//     "01:00pm - 01:30pm",
//   ];
//   const branchSlots = [
//     "THS international (kursi Road)",
//     "THS jankipuram",
//     "THS Mahanagar senior",
//     "THS Mahanagar junior",
//   ];

//   const handleDateSelection = (date) => {
//     setSelectedDate(date);
//     setSelectedTime(null);
//     setSelectedBranch(null);
//   };

//   const handleTimeSelection = (time) => {
//     if (selectedDate) {
//       setSelectedTime(time);
//       setSelectedBranch(null);
//     }
//   };

//   const handleBranchSelection = (branch) => {
//     if (selectedTime) {
//       setSelectedBranch(branch);
//     }
//   };

//   const handleInputChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const id = toast.loading("Booking your appointment...");

//     if (
//       !selectedDate ||
//       !selectedTime ||
//       !selectedBranch ||
//       !formData.parent_name ||
//       !formData.email ||
//       !formData.phone
//     ) {
//       alert("Please fill all required fields.");
//       return;
//     }

//     setIsLoading(true);
//     setResponseMessage("");
//     setErrorMessage("");

//     // Prepare API request data
//     const requestData = {
//       date: selectedDate,
//       time: selectedTime,
//       branch: selectedBranch,
//       branch_email: branchEmails[selectedBranch],
//       parent_name: formData.parent_name,
//       student_name: formData.student_name,
//       email: formData.email,
//       phone: formData.phone,
//       message: formData.message,
//     };

//     console.log(requestData);

//     const config = {
//       method: "post",
//       url: "https://ths.digitalnawab.com/api/branch-enquiry",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       data: requestData,
//     };

//     try {
//       const response = await axios.request(config);
//       console.log(JSON.stringify(response.data));
//       setTimeout(() => {
//         setResponseMessage("Appointment booked successfully!");
//         toast.success("Appointment booked successfully!", { id });
//         navigate("/thank-you");
//       }, 1000);
//       // Reset form after successful submission
//       setSelectedDate(null);
//       setSelectedTime(null);
//       setSelectedBranch(null);
//       setFormData({
//         parent_name: "",
//         student_name: "",
//         email: "",
//         phone: "",
//         message: "",
//       });
//     } catch (error) {
//       console.log(error);
//       setErrorMessage("Failed to book appointment. Please try again.");
//       toast.error("Failed to book appointment. Please try again.", { id });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const isFormDisabled = !selectedDate || !selectedTime || !selectedBranch;

//   const [open, setOpen] = React.useState(false);

//   const handleOpen = () => setOpen(!open);

//   // useEffect(() => {
//   //   if (open) {
//   //     document.body.classList.add("overflow-hidden");
//   //   } else {
//   //     document.body.classList.remove("overflow-hidden");
//   //   }
//   //   return () => document.body.classList.remove("overflow-hidden"); // Cleanup
//   // }, [open]);

//   return (
//     <>
//       <button
//         onClick={handleOpen}
//         className="font-sans flex text-md justify-center gap-2 items-center mx-auto shadow-xl text-gray-50 bg-[#213153] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#a51c30] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-5 py-2 overflow-hidden border-2 group"
//         type="submit"
//       >
//         Book A School Tour
//       </button>
//       <Dialog open={open} handler={handleOpen} className=" ">
//         <DialogHeader>
//           <div className="flex w-full justify-between items-center">
//             <h1>Schedule Your Appointment</h1>
//             <button
//               onClick={handleOpen}
//               className="bg-red-100 py-1 px-4 rounded-full"
//             >
//               x
//             </button>
//           </div>
//         </DialogHeader>
//         <DialogBody className=" h-[80vh] overflow-y-auto">
//           <div className="container max-w-full mx-auto bg-gray-100 p-1 lg:p-6 rounded-lg shadow-lg">
//             <h2 className="text-lg font-semibold mb-4 text-gray-900">
//               Select Appointment Date
//             </h2>
//             <div className="flex gap-2 mb-4">
//               {dates.map((date) => (
//                 <button
//                   key={date.value}
//                   className={`px-2 lg:px-4 py-1 lg:text-md text-sm  rounded-md text-white transition ${
//                     selectedDate === date.value
//                       ? "bg-blue-900"
//                       : "bg-blue-300 hover:bg-blue-600"
//                   }`}
//                   onClick={() => handleDateSelection(date.value)}
//                 >
//                   {date.label}
//                 </button>
//               ))}
//             </div>

//             <h2 className="text-lg font-semibold mb-4 text-gray-900">
//               Select Time Slot
//             </h2>
//             <div className="grid grid-cols-2 gap-2 mb-4">
//               {timeSlots.map((slot) => (
//                 <button
//                   key={slot}
//                   disabled={!selectedDate}
//                   className={`px-2 lg:px-4 py-1 rounded-md lg:text-md text-sm  text-white transition ${
//                     selectedDate
//                       ? selectedTime === slot
//                         ? "bg-blue-900"
//                         : "bg-blue-300 hover:bg-blue-500"
//                       : "bg-gray-300 cursor-not-allowed"
//                   }`}
//                   onClick={() => handleTimeSelection(slot)}
//                 >
//                   {slot}
//                 </button>
//               ))}
//             </div>

//             <h2 className="text-lg font-semibold mb-4 text-gray-900">
//               Select the Branch
//             </h2>
//             <div className="flex flex-wrap gap-2 mb-4">
//               {branchSlots.map((slot) => (
//                 <button
//                   key={slot}
//                   disabled={!selectedTime}
//                   className={`px-2 lg:px-4 py-1 rounded-md lg:text-md text-sm  text-white transition ${
//                     selectedTime
//                       ? selectedBranch === slot
//                         ? "bg-blue-900"
//                         : "bg-blue-300 hover:bg-blue-600"
//                       : "bg-gray-300 cursor-not-allowed"
//                   }`}
//                   onClick={() => handleBranchSelection(slot)}
//                 >
//                   {slot}
//                 </button>
//               ))}
//             </div>

//             <h2 className="text-lg font-semibold mb-4 text-gray-900">
//               Enter Your Details
//             </h2>
//             <form onSubmit={handleSubmit}>
//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <input
//                   type="text"
//                   name="parent_name"
//                   placeholder="Parent Name *"
//                   value={formData.parent_name}
//                   onChange={handleInputChange}
//                   className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30"
//                   required
//                 />
//                 <input
//                   type="text"
//                   name="student_name"
//                   placeholder="Student Name"
//                   value={formData.student_name}
//                   onChange={handleInputChange}
//                   className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="Email *"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30"
//                   required
//                 />
//                 <input
//                   type="tel"
//                   name="phone"
//                   placeholder="Mobile No *"
//                   value={formData.phone}
//                   onChange={handleInputChange}
//                   className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30"
//                   pattern="[0-9]{10}"
//                   maxLength="10"
//                   required
//                 />
//               </div>

//               <textarea
//                 name="message"
//                 placeholder="Message"
//                 value={formData.message}
//                 onChange={handleInputChange}
//                 className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30 h-20 mb-4"
//               ></textarea>

//               <button
//                 type="submit"
//                 disabled={isLoading || isFormDisabled}
//                 className={`w-1/3 py-2 rounded-md transition ${
//                   isLoading || isFormDisabled
//                     ? "bg-gray-400 cursor-not-allowed"
//                     : "bg-blue-500 text-white hover:bg-blue-600"
//                 }`}
//               >
//                 {isLoading ? "Booking..." : "Book Appointment"}
//               </button>

//               {/* Response/Error Messages */}
//               {responseMessage && (
//                 <div className="mt-4 p-3 bg-green-100 text-green-700 rounded-lg text-center">
//                   {responseMessage}
//                 </div>
//               )}
//               {errorMessage && (
//                 <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-center">
//                   {errorMessage}
//                 </div>
//               )}
//             </form>
//           </div>
//         </DialogBody>
//       </Dialog>
//     </>
//   );
// }

import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Typography,
} from "@material-tailwind/react";

export default function Tour() {
  // State for selections
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(null);

  // State for form inputs
  const [formData, setFormData] = useState({
    parent_name: "",
    student_name: "",
    email: "",
    phone: "",
    message: "",
  });

  // State for API response/error handling
  const [responseMessage, setResponseMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Branch email mapping
  const branchEmails = {
    "THS Mahanagar senior": "tenderheartssr@gmail.com",
    "THS Mahanagar junior": "tenderheartsjr@gmail.com",
    "THS international (kursi Road)": "tenderheartskrd@gmail.com",
    "THS jankipuram": "thsjkp@gmail.com",
  };

  const getNextThreeDays = () => {
    const days = [];
    const options = { weekday: "long", month: "long", day: "numeric" };
    for (let i = 1; i <= 3; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        label: date.toLocaleDateString("en-US", options),
        value: date.toISOString().split("T")[0],
      });
    }
    return days;
  };

  const dates = getNextThreeDays();
  const timeSlots = [
    "10:00am - 10:30am",
    "10:30am - 11:00pm",
    "11:00pm - 11:30pm",
    "11:30pm - 12:00pm",
    "12:00pm - 12:30pm",
    "12:30pm - 01:00pm",
    "01:00pm - 01:30pm",
  ];
  const branchSlots = [
    "THS international (kursi Road)",
    "THS jankipuram",
    "THS Mahanagar senior",
    "THS Mahanagar junior",
  ];

  const handleDateSelection = (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
    setSelectedBranch(null);
  };

  const handleTimeSelection = (time) => {
    if (selectedDate) {
      setSelectedTime(time);
      setSelectedBranch(null);
    }
  };

  const handleBranchSelection = (branch) => {
    if (selectedTime) {
      setSelectedBranch(branch);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const id = toast.loading("Booking your appointment...");

    if (
      !selectedDate ||
      !selectedTime ||
      !selectedBranch ||
      !formData.parent_name ||
      !formData.email ||
      !formData.phone
    ) {
      alert("Please fill all required fields.");
      return;
    }

    setIsLoading(true);
    setResponseMessage("");
    setErrorMessage("");

    // Prepare API request data
    const requestData = {
      date: selectedDate,
      time: selectedTime,
      branch: selectedBranch,
      branch_email: branchEmails[selectedBranch],
      parent_name: formData.parent_name,
      student_name: formData.student_name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    };

    console.log(requestData);

    const config = {
      method: "post",
      url: "https://ths.digitalnawab.com/api/branch-enquiry",
      headers: {
        "Content-Type": "application/json",
      },
      data: requestData,
    };

    try {
      const response = await axios.request(config);
      console.log(JSON.stringify(response.data));
      setTimeout(() => {
        setResponseMessage("Appointment booked successfully!");
        toast.success("Appointment booked successfully!", { id });
        navigate("/thank-you");
      }, 1000);
      // Reset form after successful submission
      setSelectedDate(null);
      setSelectedTime(null);
      setSelectedBranch(null);
      setFormData({
        parent_name: "",
        student_name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.log(error);
      setErrorMessage("Failed to book appointment. Please try again.");
      toast.error("Failed to book appointment. Please try again.", { id });
    } finally {
      setIsLoading(false);
    }
  };

  const isFormDisabled = !selectedDate || !selectedTime || !selectedBranch;

  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(!open);

  return (
    <>
      <button
        onClick={handleOpen}
        className="font-sans flex text-md justify-center gap-2 items-center mx-auto shadow-xl text-gray-50 bg-[#213153] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#a51c30] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-5 py-2 overflow-hidden border-2 group"
        type="submit"
      >
        Book A School Tour
      </button>
      <Dialog open={open} handler={handleOpen}>
        <DialogHeader>
          <div className="flex w-full justify-between items-center">
            <h1>Schedule Your Appointment</h1>
            <button
              onClick={handleOpen}
              className="bg-red-100 py-1 px-4 rounded-full"
            >
              x
            </button>
          </div>
        </DialogHeader>
        <DialogBody className="h-[50vh] overflow-scroll">
          <div className="container max-w-full mx-auto bg-gray-100 p-1 lg:p-6 rounded-lg shadow-lg">
            <h2 className="text-lg font-semibold mb-4 text-gray-900">
              Select Appointment Date
            </h2>
            <div className="flex gap-2 mb-4">
              {dates.map((date) => (
                <button
                  key={date.value}
                  className={`px-2 lg:px-4 py-1 lg:text-md text-sm  rounded-md text-white transition ${
                    selectedDate === date.value
                      ? "bg-blue-900"
                      : "bg-blue-300 hover:bg-blue-600"
                  }`}
                  onClick={() => handleDateSelection(date.value)}
                >
                  {date.label}
                </button>
              ))}
            </div>

            <h2 className="text-lg font-semibold mb-4 text-gray-900">
              Select Time Slot
            </h2>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  disabled={!selectedDate}
                  className={`px-2 lg:px-4 py-1 rounded-md lg:text-md text-sm  text-white transition ${
                    selectedDate
                      ? selectedTime === slot
                        ? "bg-blue-900"
                        : "bg-blue-300 hover:bg-blue-500"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                  onClick={() => handleTimeSelection(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>

            <h2 className="text-lg font-semibold mb-4 text-gray-900">
              Select the Branch
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {branchSlots.map((slot) => (
                <button
                  key={slot}
                  disabled={!selectedTime}
                  className={`px-2 lg:px-4 py-1 rounded-md lg:text-md text-sm  text-white transition ${
                    selectedTime
                      ? selectedBranch === slot
                        ? "bg-blue-900"
                        : "bg-blue-300 hover:bg-blue-600"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                  onClick={() => handleBranchSelection(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>

            <h2 className="text-lg font-semibold mb-4 text-gray-900">
              Enter Your Details
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  name="parent_name"
                  placeholder="Parent Name *"
                  value={formData.parent_name}
                  onChange={handleInputChange}
                  className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30"
                  required
                />
                <input
                  type="text"
                  name="student_name"
                  placeholder="Student Name"
                  value={formData.student_name}
                  onChange={handleInputChange}
                  className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile No *"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleInputChange}
                className="p-1 text-sm lg:p-2 border rounded w-full bg-white border-black/30 h-20 mb-4"
              ></textarea>

              <button
                type="submit"
                disabled={isLoading || isFormDisabled}
                className={`w-1/3 py-2 rounded-md transition ${
                  isLoading || isFormDisabled
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-500 text-white hover:bg-blue-600"
                }`}
              >
                {isLoading ? "Booking..." : "Book Appointment"}
              </button>

              {/* Response/Error Messages */}
              {responseMessage && (
                <div className="mt-4 p-3 bg-green-100 text-green-700 rounded-lg text-center">
                  {responseMessage}
                </div>
              )}
              {errorMessage && (
                <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-center">
                  {errorMessage}
                </div>
              )}
            </form>
          </div>
        </DialogBody>
        <DialogFooter className="space-x-2"></DialogFooter>
      </Dialog>
    </>
  );
}
