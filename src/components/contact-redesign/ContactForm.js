import { useState } from "react";

/*
 * "Drop Us A Message" form.
 *
 * The state shape, field names, the radio-by-id handling and the submit
 * behaviour are carried over from the previous Contact page unchanged — this
 * is a restyle only. The form still posts nowhere; it logs and confirms
 * locally, exactly as before.
 */

const SUBJECTS = [
  { id: "generalInquiry", label: "General Inquiry" },
  { id: "generalHelp", label: "General Help" },
  { id: "generalQuery", label: "General Query" },
  { id: "generalReply", label: "General Reply" },
];

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  subject: "generalInquiry",
  message: "",
};

const ContactForm = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);

  const handleChange = (e) => {
    const { name, value, type, id } = e.target;

    // For radio buttons, we use the id as the value
    if (type === "radio") {
      setFormData({
        ...formData,
        [name]: id,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Here you would normally handle the form submission
    alert("Message sent successfully!");
    // Reset form
    setFormData(EMPTY_FORM);
  };

  return (
    <div className="c4con__form-card">
      <h3 className="c4con__form-title">Drop Us A Message</h3>

      <form className="c4con__form" onSubmit={handleSubmit}>
        <div className="c4con__row">
          <div className="c4con__field">
            <label htmlFor="firstName">
              First Name <span aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              autoComplete="given-name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="c4con__field">
            <label htmlFor="lastName">
              Last Name <span aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              autoComplete="family-name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="c4con__row">
          <div className="c4con__field">
            <label htmlFor="email">
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="c4con__field">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              autoComplete="tel"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="+44 (0) 123 456 789"
            />
          </div>
        </div>

        <fieldset className="c4con__fieldset">
          <legend>Select Subject</legend>
          <div className="c4con__radios">
            {SUBJECTS.map((subject) => (
              <label
                className="c4con__radio"
                key={subject.id}
                htmlFor={subject.id}
              >
                <input
                  type="radio"
                  name="subject"
                  id={subject.id}
                  checked={formData.subject === subject.id}
                  onChange={handleChange}
                />
                <span>{subject.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="c4con__field">
          <label htmlFor="message">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
            required
          />
        </div>

        <button className="c4con__submit" type="submit">
          Send Message
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h13M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
