export default function LoginForm() {
  return (
    <form className="login-form">
      <input placeholder="Email" type="email" />
      <input placeholder="Password" type="password" />
      <button type="submit">Login</button>
    </form>
  )
}