import React, { useRef } from "react";
import Card from "./card";

function FormRef() {
  const fullNameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      fullName: fullNameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
      passwordConfirmation: confirmPasswordRef.current.value
    };

    if (formData.password !== formData.passwordConfirmation) {
      alert("Passwords do not match!");
      return;
    }

    alert("Form submitted successfully!");

    console.log(formData);
  };

  return (
    <Card>
      <form id="info-form" onSubmit={handleSubmit}>
        <h2>Form Using useRef</h2>

        <input
          type="text"
          id="full_name"
          placeholder="Full Name"
          ref={fullNameRef}
          required
        />

        <input
          type="email"
          id="email"
          placeholder="Email"
          ref={emailRef}
          required
        />

        <input
          type="password"
          id="password"
          placeholder="Password"
          ref={passwordRef}
          required
        />

        <input
          type="password"
          id="password_confirmation"
          placeholder="Confirm Password"
          ref={confirmPasswordRef}
          required
        />

        <button type="submit">Submit</button>
      </form>
    </Card>
  );
}

export default FormRef;