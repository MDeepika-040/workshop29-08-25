import {Router, Route} from "react-router-dom";
import Page from "./page";
function App() {
  return (  
    <Router>
      <Route path="/" element = {<Page />}/>
    </Router>

  );
}

export default App;