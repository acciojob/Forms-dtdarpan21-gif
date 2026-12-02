import React from "react";
import {
  BrowserRouter,
  Switch,
  Route,
  Link
} from "react-router-dom";

import Form from "./Form";
import FormRef from "./FormRef";
import FormState from "./FormState";

import "../styles/App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="container">

        <h1>React Form Handling</h1>

        <nav>
          <Link id="form-link" to="/">Basic Form</Link>

          <Link id="form-ref-link" to="/form-ref">
            useRef Form
          </Link>

          <Link id="form-state-link" to="/form-state">
            useState Form
          </Link>
        </nav>

        <Switch>
          <Route exact path="/" component={Form} />
          <Route path="/form-ref" component={FormRef} />
          <Route path="/form-state" component={FormState} />
        </Switch>

      </div>
    </BrowserRouter>
  );
}

export default App;
