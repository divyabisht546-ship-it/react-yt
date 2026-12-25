
import Card from './components/card.jsx';
import Navbar from './components/navbar.jsx';
// components kaa ek faydaa haii maii particular cheej ko modify kar saktihuu isse baaki log disturb nahi hungee
const App = () => {
  const user = 'radhavallabh';
  return (
    <div>
      <div className="card">
        <h1>Radhe Radhe ❤️</h1>
        <p>
          Welcome to my React application.
          Shri Radha Rani ki kripa sab par bani rahe.
        </p>
      </div>

      <h1>Radhe Radhe {user} 🙏</h1>
<Navbar></Navbar>
<Navbar></Navbar>
      <Card />
         <br/>
      <Card/>
      <br/>
    </div>
  );
};

export default App;