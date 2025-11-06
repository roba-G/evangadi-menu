import FoodTemplate from './FoodTemplate';
import menu from '../../commonResource/data';

function FoodItemFun() {
  return (
        <div className="foods-container">
          {menu.map((elt, i) => {
            return (
              <FoodTemplate
                key={i} {...elt}
              />
            );
          })}
    </div>
  );
}

export default FoodItemFun
