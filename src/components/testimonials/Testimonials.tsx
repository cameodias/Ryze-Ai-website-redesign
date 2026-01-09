import TestimonialCard from "./TestimonialCard";
import "./Testimonials.css";

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2>Trusted by Growing Teams</h2>
      <p className="subtitle">
        See how businesses use Ryze AI to convert more leads.
      </p>

      <div className="testimonials-grid">
        <TestimonialCard
          name="Ananya Sharma"
          role="Head of Sales"
          company="TechNova"
          quote="Ryze AI helped us respond to leads instantly and increased our conversion rate significantly."
          image="/testimonials/user1.png"
        />

        <TestimonialCard
          name="Rahul Mehta"
          role="Founder"
          company="StartupX"
          quote="The AI conversations feel natural. Our sales team saves hours every day."
          image="/testimonials/user2.png"
        />

        <TestimonialCard
          name="Sarah Williams"
          role="Growth Manager"
          company="CloudWorks"
          quote="The analytics and lead qualification features are incredibly valuable for scaling."
          image="/testimonials/user3.png"
        />
      </div>
    </section>
  );
};

export default Testimonials;
