import React, { useState } from 'react';
import Swal from 'sweetalert2'; // ✅ Import SweetAlert2
import './Contact.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import mail_icon from '../../assets/mail_icon.svg';
import location_icon from '../../assets/location_icon.svg';
import phone_icon from '../../assets/call_icon.svg';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "093d3950-3220-4d3f-8b0a-99a1589bd607");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      Swal.fire({
        title: '✅ Success!',
        text: 'Your form has been submitted successfully.',
        icon: 'success',
        confirmButtonColor: '#4caf50',
        confirmButtonText: 'OK'
      });
      setResult("");
      event.target.reset();
    } else {
      Swal.fire({
        title: '❌ Error',
        text: data.message || 'Something went wrong. Please try again.',
        icon: 'error',
        confirmButtonColor: '#f44336',
        confirmButtonText: 'Try Again'
      });
      setResult("");
    }
  };

  return (
    <div id='contact' className="contact">
      {/* Title Section */}
      <div className="contact-title">
        <h1>Get in touch</h1>
        <img src={theme_pattern} alt="" />
      </div>

      {/* Contact Section */}
      <div className="contact-section">
        {/* Left Side */}
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            Whether you have a question, want to collaborate, or just want to say hi, feel free to reach out!
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="Email" />
              <p>ayushkummar90@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="Location" />
              <p>New Delhi, India</p>
            </div>
            <div className="contact-detail">
              <img src={phone_icon} alt="Phone" />
              <p>+91 90281 31920</p>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <form className="contact-right" onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" placeholder="Enter Your Name" name="name" required />

          <label>Your Email</label>
          <input type="email" placeholder="Enter Your Email" name="email" required />

          <label>Your Message</label>
          <textarea
            name="message"
            cols="30"
            rows="10"
            placeholder="Enter Your Message"
            required
          ></textarea>

          <button type="submit" className="contact-submit">Send Message</button>
        </form>

        {/* Optional status text */}
        {result && <p>{result}</p>}
      </div>
    </div>
  );
};

export default Contact;
