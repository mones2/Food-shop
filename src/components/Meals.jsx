import { useEffect,useState } from "react";
import Button from "../UI/Button.jsx"



export default function Meals() {
    const [meals,setMeals]= useState([]);
    useEffect(() => {
        async function fechMeals() {
            const response = await fetch('http://localhost:3000/meals');
            const meals = await response.json();
            if (!response.ok) {
                throw new error
            }
            setMeals(meals);

        }
        fechMeals();
    }
, [])
    return (
        <ul id="meals">
            {meals.map((meal) => 
                
                {
                    return(
                        <li className="meal-item" key={meal.id} >
                            <article>
                                <img src={`http://localhost:3000/${meal.image}`} alt="img" />
                                <div>
                                    <h3>{meal.name}</h3>
                                    <p className="meal-item-price">{meal.price}</p>
                                    <p className="meal-item-descriptio">{meal.description}</p>
                                </div>
                                <div>
                                    <p className="meal-item-action">
                                        <button className="text-button">add to cart</button>
                                    </p>
                                </div>
                            </article>
                        </li>
                    );
                }
            )}

            
        </ul>
    );
}

    // "id": "m1",
    // "name": "Mac & Cheese", 
    // "price": "8.99",
    // "description": "Creamy cheddar cheese mixed with perfectly cooked macaroni, topped with crispy breadcrumbs. A classic comfort food.",
    // "image": "images/mac-and-cheese.jpg"