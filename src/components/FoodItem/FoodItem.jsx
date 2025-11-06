import { Component } from 'react'


 class FoodItem extends Component {
     render() {
         const { imgUrl, foodName, price, description } = this.props; 
    return (
      <div>
        <div className="single-food">
          <div className="img">
            <img src={imgUrl} />
          </div>
          <div className="title-price">
            <h3>{foodName}</h3>
            <p>{price}</p>
          </div>
          <div className="food-desc">
            {description}
          </div>
        </div>
      </div>
    );
  }
}

export default FoodItem;