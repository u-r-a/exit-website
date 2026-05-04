import './Register.css'

export default function Register() {
  return (
    <div className="register-page">
      <h1 className="page-title">Register</h1>
      <p className="register-note">Sign in first to continue.</p>

      <div className="register-card">
        <h2 className="register-card-title">Student registration</h2>
        <p className="register-card-desc">
          Your signed-in email is used for contest updates.
        </p>
        <button className="register-auth-btn" type="button">
          Sign in to register
        </button>
      </div>
    </div>
  )
}
