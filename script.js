// Fruit Catalog Project

const fruits = [
  {
    name: "Apple",
    color: "Red",
    calories: 52,
    price: 3.5,
    country: "USA",
    alt: "a red apple on a white background",
  },
  {
    name: "Banana",
    color: "Yellow",
    calories: 89,
    price: 1.2,
    country: "Ecuador",
    alt: "A fresh banana on a white background",
  },
  {
    name: "Orange",
    color: "Orange",
    calories: 47,
    price: 2.8,
    country: "Spain",
    alt: "lots of orange slices",
  },
  {
    name: "Strawberry",
    color: "Red",
    calories: 32,
    price: 6.0,
    country: "Mexico",
    alt: "a pile of cut up strawberries",
  },
  {
    name: "Mango",
    color: "Orange",
    calories: 60,
    price: 4.0,
    country: "India",
    alt: "a stack of mangos",
  },
  {
    name: "Grapes",
    color: "Green",
    calories: 69,
    price: 2.5,
    country: "Italy",
    alt: "a heap of grapes",
  },
  {
    name: "Pineapple",
    color: "Brown",
    calories: 50,
    price: 3.0,
    country: "Costa Rica",
    alt: "a pineapple cut in half",
  },
];

// Target card-container
const container = document.querySelector("#card-container");

// ----------------------
// LOOP STARTS HERE
// ----------------------

for (let fruit of fruits) {
  // Create card (article)
  const card = document.createElement("article");

  // give the new article a class
  card.classList.add("fruit-card");

  // Create H2
  const title = document.createElement("h2");
  // give h2 some text
  title.textContent = fruit.name;
  // give h2 a class
  title.classList.add("fruit-name");

  // Create img
  const image = document.createElement("img");
  // add src and alt attributes
  image.src = `images/${fruit.name}.jpg`;
  image.alt = fruit.alt;
  // add a class to the img
  image.classList.add("fruit-image");

  // Create info paragraph
  const info = document.createElement("p");
  // add textContent
  info.textContent = `Color: ${fruit.color}, Country: ${fruit.country}`;
  // add a class
  info.classList.add("fruit-info");

  // Create calories paragraph
  const calories = document.createElement("p");
  // add textContent
  calories.textContent = `Calories: ${fruit.calories} per 100g`;
  // add a class
  calories.classList.add("fruit-calories");

  // Create price paragraph
  const price = document.createElement("p");
  // add textContent
  price.textContent = `Price: ${fruit.price} per kg`;
  // add a class
  price.classList.add("fruit-price");

  // append h2, img, p, p ,p  into the article
  card.append(title, image, info, calories, price);

  // onSale variable stores true or false, 50/50
  const onSale = Math.random() > 0.5;

  // append the article to the container
  container.append(card);

  if (onSale) {
    // create new p element for sale price
    const salePrice = document.createElement("p");
    // set textContent, should be 50% of original price.
    salePrice.textContent = `SALE PRICE!! ${(fruit.price / 1.5).toFixed(2)}kr per kg`;
    // give a class to salePrice to style it
    salePrice.classList.add("salePrice");
    // append the salePrice to the card
    card.append(salePrice);
    // style old price with a strikeout and grey
    price.classList.add("strikethrough");
  }

  // Loop ends here!!! -----------------------------------
}
