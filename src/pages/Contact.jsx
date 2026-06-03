import PageWrapper from "../components/PageWrapper";

function ContactPage() {
  return (
    <PageWrapper>
      <section className="contact">
        <h1>Contact Us</h1>

        <p>
          We'd love to hear from you.
        </p>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea
            placeholder="Your Message"
            rows="5"
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>
      </section>
    </PageWrapper>
  );
}

export default ContactPage;