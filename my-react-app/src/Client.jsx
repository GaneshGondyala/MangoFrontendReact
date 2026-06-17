export default function Client({ goHome }) {
  return (
    <div>
      <h1>Login</h1>
      
      <input type="text" id="username" placeholder="Enter username" />
      <input type="password" id="password" placeholder="Enter password" />
        <button onClick={ProceedLogin}>Login</button>
        <button onClick={goHome}>Home</button>
    </div>
  );
}
function ProceedLogin() {
  const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    alert(`Username: ${username}\nPassword: ${password}`);
}