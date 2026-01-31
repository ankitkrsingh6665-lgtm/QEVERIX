import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, CreditCard, IndianRupee } from "lucide-react";

const API_BASE =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:8082";

export default function Payment() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const internship = {
    title: "Full Stack / Software Internship",
    duration: "8 Weeks",
    price: 4999,
  };

  // Load Razorpay script (UNCHANGED)
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  /* =================================================
     ✅ NEW LOGIC 1 — BACKEND CONFIRM PAYMENT (TEMP)
     ================================================= */
  const handleDirectPaymentConfirm = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("authToken"); // ✅ correct key
      if (!token) {
        alert("Please login again");
        navigate("/login");
        return;
      }

      const res = await fetch(
        "http://localhost:8082/api/payments/confirm",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            amount: 1999,
            provider: "RAZORPAY", // 🔒 future-proof
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        console.error("Payment error:", data);
        alert(data.message || "Payment failed");
        return;
      }

      alert("✅ Payment successful!");
      navigate("/internship-dashboard");

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* =================================================
     ✅ NEW LOGIC 2 — CONTINUE WITH FREE TRIAL
     ================================================= */
  const handleFreeTrial = () => {
    alert("🎁 3 Days Free Trial Activated");
    navigate("/internship-dashboard");
  };

  /* =================================================
     EXISTING RAZORPAY LOGIC (UNCHANGED)
     ================================================= */
  const handlePayment = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/payment/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify({
          amount: internship.price * 100,
        }),
      });

      const order = await res.json();
      if (!res.ok) throw new Error("Order creation failed");

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY || "rzp_test_xxxxx",
        amount: order.amount,
        currency: "INR",
        name: "SoftAura",
        description: internship.title,
        order_id: order.orderId,

        handler: async function (response) {
          const verify = await fetch(
            `${API_BASE}/api/payment/verify`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("authToken")}`,
              },
              body: JSON.stringify(response),
            }
          );

          if (verify.ok) {
            alert("Payment successful 🎉");
            navigate("/internship-dashboard");
          } else {
            alert("Payment verification failed");
          }
        },

        prefill: {
          name: localStorage.getItem("userName"),
          email: "user@email.com",
        },

        theme: { color: "#FACC15" },

        method: {
          card: true,
          upi: true,
          netbanking: true,
          emi: true,
          paylater: true,
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();

    } catch (err) {
      console.error(err);
      alert("Payment initiation failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-4 text-yellow-400">
          Complete Your Enrollment
        </h1>

        {/* Internship Summary */}
        <div className="bg-[#111] rounded-xl p-4 mb-6 space-y-2">
          <p className="font-semibold">{internship.title}</p>
          <p className="text-sm text-gray-400">
            Duration: {internship.duration}
          </p>
          <p className="text-xl font-bold text-yellow-400 flex items-center gap-1">
            <IndianRupee size={18} /> {internship.price}
          </p>
        </div>

        {/* INFO */}
        <div className="text-sm text-gray-300 mb-6 space-y-2">
          <p className="flex items-center gap-2">
            <ShieldCheck size={16} /> 3 Days Free Trial Available
          </p>
          <p className="flex items-center gap-2">
            <CreditCard size={16} /> Secure payment via Razorpay
          </p>
        </div>

        {/* 🔥 CTA BUTTONS */}
        <button
          onClick={handlePayment}
          className="w-full py-3 bg-yellow-500 text-black font-semibold rounded-xl hover:bg-yellow-400 transition mb-3"
        >
          Pay ₹{internship.price} & Join Internship
        </button>

        {/* ✅ FREE TRIAL BUTTON */}
        <button
          onClick={handleFreeTrial}
          className="w-full py-3 border border-yellow-500/40 text-yellow-400 font-semibold rounded-xl hover:bg-yellow-500/10 transition"
        >
          Continue with 3 Days Free Trial
        </button>

        {/* TEMP CONFIRM (OPTIONAL, FOR TESTING) */}
        <button
          onClick={handleDirectPaymentConfirm}
          disabled={loading}
          className="w-full mt-4 text-sm text-gray-400 underline"
        >
          (Dev) Confirm Payment without Razorpay
        </button>

        <p className="text-center text-xs text-gray-500 mt-4">
          By proceeding, you agree to our terms & policies.
        </p>

      </div>
    </div>
  );
}
