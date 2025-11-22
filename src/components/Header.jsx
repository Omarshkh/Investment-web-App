import logo from "../assets/investment-calculator-logo.png";

export default function Header() {
  return (
    <header id="header">
      <img src={logo} alt="Logo Showing a money bag" />
      <h1>Invesment calculator</h1>
    </header>
  );
}
