import logo from './logo.svg';
import './App.css';
import Firstcomponent from './components/Firstcomponent';
import Taskcomponent from './components/Taskcomponent';
import Recapcomponent from './components/Recapday1';
import Productscomponents from './components/Productscomponents';
import Secondcomponent from './components/Seconcomponent';
import Thirdcomponent from './components/Thirdcomponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Introduction to ReactJS</h1>
      </header>
      <h2>About Meh</h2>
      <p>Im very sarcastic and its my whole personality!If you dont like me then suck my fat one!</p>
      <h3>Ginah Ndinda</h3>
      <p>My sister my friend my sidekick till the end!</p>
      <h4>Heartless- The weeknd</h4>
      <p>Cause im heartless and im back to my ways cause im heartless all this money and this pain got me heartless more life for life cause im heartless,said im heartless tried to be a better man but im heartless never be a weddin plan for the heartless more life for life cause im heartless!</p>

      <Firstcomponent />
      <Taskcomponent/>
      <Recapcomponent></Recapcomponent>
      <Productscomponents></Productscomponents>
      <Secondcomponent/>
      <Thirdcomponent/>
    </div>
  );
}

export default App;
