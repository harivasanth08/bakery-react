import { useState } from "react";

function BakeryMessage() {
  const [message, setMessage] = useState(
    "Welcome to Breads Bakery 🍞"
  );

  return (
    <section className="message-section">
      <h2>{message}</h2>

      <button
        onClick={() =>
          setMessage(
            "Fresh bread is being baked right now! 🔥"
          )
        }
      >
        Check Today's Status
      </button>
    </section>
  );
}

export default BakeryMessage;