export default function UserCard({ name, subtitle, email, company, avatarSeed = 'user', loading = true, variant = 'highlight' }) {
  return (
    !loading ? 
    (<article className="user-card" style={{borderColor: variant == 'highlight' ? '#61dafb' : '#e2e8f0' }}>
      <img
        className="avatar"
        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`}
        alt={`${name} avatar`}
      />
      <div className="info">
        <h3>{name}</h3>
        <p>{subtitle}</p>
        <p className="email">{email}</p>
        <p className="company">{company}</p>
      </div>
    </article>)
    :
  (
    <article className='user-card'>
    <p>Loading...</p>
    </article>)
  )}
