export default function AdminAccess(){
  return <main className='section'>
    <div className='container'>
      <div className='card admin-access' role='status'>
        <span className='eyebrow'>Restricted area</span>
        <h2>Admin access is locked</h2>
        <p className='muted'>The admin dashboard is unavailable until the university authentication backend is connected. For security, this page does not accept a client-side password.</p>
        <p className='muted'>Once authentication is configured, authorized staff can sign in at <b>/admin</b>.</p>
      </div>
    </div>
  </main>
}
