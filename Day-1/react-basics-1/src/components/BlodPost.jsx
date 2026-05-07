import "../index.css";

const Card = ({ image, title, description, content }) => {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <h1 className="title">{title}</h1>
      <h6 className="description">{description}</h6>
      <p className="content">{content}</p>
    </div>
  );
};

export default Card;
