import ContactForm from "./form";
function ContactPage() {
  return (
    <main className="page-root">
      <header className="hero">
        <h1 className="hero-title">Get In Touch</h1>
        <p className="hero-sub">
          Have a question or want to work together? We'd love to hear from you.
          Fill out the form below and we'll get back to you as soon as possible.
        </p>
      </header>

      <section className="form-wrap">
        <ContactForm />
      </section>
    </main>
  );
}

export default ContactPage;
