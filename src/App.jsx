import { Component } from "react";
import Header from "./components/Header/Header";
import FoodItemFun from "./components/FoodItem/FoodItemFun";

class App extends Component {
  render() {
    return (
      <div className="all-container">
        <Header />
        <FoodItemFun />
        </div>
);
  }
}

export default App;
