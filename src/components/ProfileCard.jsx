export default function ProfileCard({ title, instructor, image, description }) {
  return (
    <div className="profile-card">
      <div className="profile-image">
        <img src={image} alt={title} />
      </div>

      <div className="profile-info">
        <h3>{title}</h3>

        <p>{description}</p>

        <span>Instructor: {instructor}</span>
      </div>
    </div>
  );
}
