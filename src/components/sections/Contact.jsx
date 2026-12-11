import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { FiArrowUpRight } from "react-icons/fi";
import { contactDetail } from "../../constant/constant";

const fields = [
  { name: "from_name", label: "Name", autoComplete: "name", rules: { required: "Enter your name." } },
  {
    name: "from_mail",
    label: "Email",
    type: "email",
    autoComplete: "email",
    rules: {
      required: "Enter your email address.",
      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." },
    },
  },
  { name: "message", label: "Message", rules: { required: "Enter a message." } },
];

const Contact = () => {
  const form = useRef(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [status, setStatus] = useState("");

  const sendEmail = async () => {
    setStatus("");
    try {
      await emailjs.sendForm(
        "service_pou5xe2",
        "template_wah5goh",
        form.current,
        "jxp9-W7ulF7oPB9sX"
      );
      reset();
      setStatus("Message sent successfully.");
    } catch {
      setStatus("Your message couldn’t be sent. Try again or email me directly.");
    }
  };

  return (
    <div className="contact-layout">
      <div className="section-heading">
        <h2>Contact me</h2>
        <address className="contact-details">
          <a href={`mailto:${contactDetail.email}`}>{contactDetail.email}</a>
          <a href={`tel:${contactDetail.phone}`}>{contactDetail.phone}</a>
          <a href="https://maps.app.goo.gl/wxgbiVHk3qBue9HG9">{contactDetail.location}</a>
        </address>
      </div>
      <form className="contact-form" ref={form} onSubmit={handleSubmit(sendEmail)} noValidate data-reveal="contact">
        {fields.map(({ name, label, type, autoComplete, rules }) => {
          const error = errors[name];
          const inputProps = {
            id: `contact-${name}`,
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `contact-${name}-error` : undefined,
            required: true,
            ...register(name, rules),
          };

          return (
            <div key={name} className="contact-field">
              <label htmlFor={inputProps.id}>{label}</label>
              {name === "message" ? <textarea {...inputProps} rows={5} /> : (
                <input {...inputProps} type={type ?? "text"} autoComplete={autoComplete} spellCheck={type !== "email"} />
              )}
              {error && <p className="contact-error" id={`contact-${name}-error`}>{error.message}</p>}
            </div>
          );
        })}
        <div className="contact-actions">
          <button className="site-button site-button-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Send message"} <FiArrowUpRight aria-hidden="true" />
          </button>
          <p role="status">{isSubmitting ? "Sending your message…" : status}</p>
        </div>
      </form>
    </div>
  );
};

export default Contact;
