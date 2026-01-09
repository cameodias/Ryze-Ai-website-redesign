

interface Props {
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
}

const TestimonialCard = ({ name, role, company, quote, image }: Props) => {
  return (
    <div className="testimonial-card">
      <p className="quote">“{quote}”</p>

      <div className="user">
        <img src={image} alt={name} />
        <div>
          <strong>{name}</strong>
          <span>
            {role}, {company}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
