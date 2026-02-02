import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";

const MyForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    parent_name: "",
    phone: "",
    dob: "",
    child_name: "",
    message: "",
  });

  const [captchaVerified, setCaptchaVerified] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCaptchaChange = (value) => {
    if (value) {
      setCaptchaVerified(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!captchaVerified) {
      toast.error("Please complete the reCAPTCHA!");
      return;
    }

    const id = toast.loading("Sending Request ...");

    try {
      const response = await axios.post(
        "https://ths.digitalnawab.com/api/enquiry",
        formData
      );
      console.log("Response:", response.data);
      setTimeout(() => {
        toast.success("Submitted Successfully", { id });
        navigate("/thank-you");
      }, 1000);
    } catch (error) {
      console.error("Error submitting form:", error);
      error?.response?.data?.errors?.forEach((value) => {
        toast.error(value, { id });
      });
      toast.error("Error submitting form", { id });
    }
  };

  return (
    <>
      <form className="grid grid-cols-2 gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1 lg:col-span-1 col-span-2">
          <label className="text-black font-semibold" htmlFor="parent_name">
            Parent Name
          </label>
          <input
            className="border-[1px] shadow border-gray-700 rounded p-2 lg:p-3"
            type="text"
            name="parent_name"
            id="parent_name"
            placeholder="Parent Name"
            value={formData.parent_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-1 lg:col-span-1 col-span-2">
          <label className="text-black font-semibold" htmlFor="phone">
            Phone Number
          </label>
          <input
            className="border-[1px] shadow border-gray-700 rounded p-2 lg:p-3"
            type="tel"
            name="phone"
            id="phone"
            maxLength={13}
            minLength={10}
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex w-full flex-col gap-1 lg:col-span-1 col-span-2">
          <label className="text-black font-semibold" htmlFor="dob">
            Date of Birth
          </label>
          <input
            className="border-[1px] shadow border-gray-700 rounded p-2 lg:p-3"
            type="date"
            name="dob"
            id="dob"
            value={formData.dob}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-1 lg:col-span-1 col-span-2">
          <label className="text-black font-semibold" htmlFor="child_name">
            Child Name
          </label>
          <input
            className="border-[1px] shadow border-gray-700 rounded p-2 lg:p-3"
            type="text"
            name="child_name"
            id="child_name"
            placeholder="Child Name"
            value={formData.child_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-span-2 flex flex-col gap-1">
          <label className="text-black font-semibold" htmlFor="message">
            Message <span className="text-gray-500">(Optional)</span>
          </label>
          <textarea
            className="border-[1px] shadow border-gray-700 rounded p-2 lg:p-3"
            name="message"
            id="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* reCAPTCHA */}
        <div className="col-span-2 flex justify-center mt-2">
          <ReCAPTCHA
            sitekey="6Lcrq-8qAAAAAMX6jIwUxj0IQaHF1KTlNCL522UY"
            onChange={handleCaptchaChange}
          />
        </div>

        <div className="flex justify-center lg:justify-end w-full mt-3 col-span-2">
          <button
            type="submit"
            className={`px-4 py-2 rounded transition ${
              captchaVerified
                ? "bg-[#213153] text-white hover:bg-blue-900"
                : "bg-gray-400 text-gray-200 cursor-not-allowed"
            }`}
            disabled={!captchaVerified}
          >
            Send Now
          </button>
        </div>
      </form>
    </>
  );
};

export default MyForm;
