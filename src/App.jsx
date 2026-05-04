import logo from './logo.svg';
import './App.css';
import { use, useState } from 'react';
import React from 'react';


export const user = {
  name: '',
};
function App() {
  // Your goal: This function should be called WITH A VALUE for name when the
  // <button> is clicked
  function handleCreateUser(name) {
    user.name = name;
  }
  let name = "george";
  return (
    <div id="app">
      <h1>User Login</h1>
      <p>
        <label>Name</label>
        {/* You don't need to do anything with this input! */}
        <input type="text" />
      </p>
      <p id="actions">
        <button onClick={() => handleCreateUser(name)}>Create
          User</button>
      </p>
    </div>
  );
}

function App2() {

  // Working with State
  // You're working on a part of an online shop where a discounted price should be
  // displayed on the screen once the user clicked a button.
  // Your task is to add an **event listener** to listen for **clicks** on the button
  // that's already included in the `App` component.
  // Upon a button click, the **price should change** from `$100` to `$75`.
  // **Add a state value** to the existing `App` component function and make sure the
  // state value is both **updated** upon button clicks and **output** as part of the
  // JSX code.
  const [price, discountedPrice] = useState(100)
  function handleClick() {

    discountedPrice(75);

  }
  return (
    <div>
      <p data-testid="price">{price}</p>
      <button onClick={handleClick}>Apply Discount</button>
    </div>

  );
}

// ## Question 3
// ## Task
// You're working on a part of a web app that's responsible for **showing a
// warning** when a user is about to perform a dangerous action.
// Therefore, your task is to **conditionally** show a warning box once a user
// has **clicked** a specific button. Inside that warning dialog, another button
// allows users to **dismiss the warning** (i.e., remove the warning box from the
// screen).
// The finished app should display the div with the 'alert' id when the Delete button
// is clicked.
// When the proceed button is clicked, it should hide the 'alert' div.
// ```jsx
//question

function App3() {

  const [alertId, setAlertId] = useState("hidden")

  function handleClick() {
    setAlertId("hidden");
  }
  return (
    <div>
      <div data-testid="alert" id={alertId}>
        <h2>Are you sure?</h2>
        <p>These changes can't be reverted!</p>
        <button onClick={handleClick}>Cancel</button>
        <button onClick={handleClick}>Proceed</button>
      </div>
      <button onClick={() => setAlertId("alert")}>Delete</button>
    </div>
  );
}


// ## Question 4
// ## Task
// Your task is to **dynamically** apply a CSS class (`active`) to the `<p>Style
// me</p>` element in the provided React app.
// The class should be applied when the `<button>` is clicked for the first time.
// ```jsx
// //question

// don't change the Component name "App"
function App4() {

  const [currentStyle, setCurrentStyle] = useState("")

  return (
    <div>
      <p className={currentStyle}>Style me!</p>
      <button onClick={() => setCurrentStyle("active")}>Toggle style</button>
    </div>
  );
}


// # Question 5
// ## Task
// You're working on a "Todo List" web app and your task is to **output a list of
// dummy todo items** **dynamically**. For this task, a `Todo` component has been
// prepared for you, though you must still add some code to it to **receive and
// output** the todo text.
// To be more precise: In the `App` component, you should transform
// the `DUMMY_TODOS` array that's provided to you (which must not be changed!) to a
// list of JSX elements (`<Todo>` elements to be precise). Every `Todo` component item
// must receive and output the todo text via a prop called `text`.
// ```jsx
// //question

export function Todo({text}) {
  return <li>{text}</li>;
}
// don't remove the export keyword here!
export const DUMMY_TODOS = [
  'Learn React',
  'Practice React',
  'Profit!'
];
// don't change the Component name "App"
function App5() {
  return (
    <ul>
      {DUMMY_TODOS.map((item) => <Todo text = {item}/>)}
    </ul>

  )
}


export default App;
