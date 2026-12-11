export default function SignupForm() {
  return (
    <form className="signup-form">
      <input placeholder="School Name" />
      <input placeholder="Full Name" />
      <input placeholder="Email" type="email" />
      <input placeholder="Password" type="password" />
      <button type="submit">Create School Account</button>
    </form>
  )
}