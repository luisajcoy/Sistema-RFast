import React, { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function CaptchaComponent({ onCaptchaChange }) {
  const captcha = useRef(null);

  const onChange = (value) => {
    console.log("Token reCAPTCHA:", value);

    // Notificar al componente padre del cambio
    if (onCaptchaChange) {
      onCaptchaChange(value);
    }
  };

  const onExpired = () => {
    console.log("reCAPTCHA expirado");
    if (onCaptchaChange) {
      onCaptchaChange(null);
    }
  };

  const onError = (error) => {
    console.log("Error en reCAPTCHA:", error);
    console.log("Verifica la conexión a internet y la site key");
    if (onCaptchaChange) {
      onCaptchaChange(null);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginBottom: "10px",
      }}
    >
      <ReCAPTCHA
        ref={captcha}
        sitekey="6LfhSNkrAAAAAB7d8aZzhHyPGw2btb7MBusRXZ3T"
        onChange={onChange}
        onExpired={onExpired}
        onErrored={onError}
        theme="light"
        size="normal"
      />
    </div>
  );
}
