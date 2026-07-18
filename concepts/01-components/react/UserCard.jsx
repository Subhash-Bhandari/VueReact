export default function UserCard({ name, email, company, avatarSeed = 'user' }) {
  return (
    <article className="user-card">
      <img
        className="avatar"
        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`}
        alt={`${name} avatar`}
      />
      <div className="info">
        <h3>{name}</h3>
        <p className="email">{email}</p>
        <p className="company">{company}</p>
      </div>
    </article>
  )
}
