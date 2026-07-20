/**
 * Vue mental model → React mental model
 * - Vue: Single File Component (.vue) with <template>, <script>, <style>
 * - React: Function that returns JSX — UI and logic in one .jsx file
 */
import { useEffect, useState } from 'react'
import { fetchUser } from '@shared/api/client'
import UserCard from './UserCard'

export default function ComponentsDemo() {
  const [user, setUser] = useState({
    name: '',
    email: '',
    company: { name: '' },
    username: 'user',
    loading: true
  })

  useEffect(() => {
    fetchUser(1).then(({ data }) => {
      if (data) setUser({...data, loading: false})
    })
  }, [])

  return (
    <div className="demo">
      <h2>Components &amp; JSX</h2>
      <p className="hint">
        Vue uses a <code>&lt;template&gt;</code> block. React uses JSX inside{' '}
        <code>return (...)</code>.
      </p>

      <UserCard
        name={user.name}
        subtitle={user.username}
        email={user.email}
        company={user.company.name}
        avatarSeed={user.username}
        loading={user.loading}
        variant="highlight"
      />
    </div>
  )
}
