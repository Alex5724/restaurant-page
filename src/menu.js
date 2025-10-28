export default function menuPage() {
    const content = document.querySelector('#content');
    content.classList.add('menu-content');

    const contentChild = document.createElement('div');
    contentChild.classList.add('menu-contentChild');

    const title = document.createElement('h1');
    title.classList.add('menu-title');

    const child1 = document.createElement('div');
    const child2 = document.createElement('div');
    const child3 = document.createElement('div');
    const child4 = document.createElement('div');
    child1.classList.add('menu-drinks');
    child2.classList.add('menu-drinks');
    child3.classList.add('menu-drinks');
    child4.classList.add('menu-drinks');

    const child1Title = document.createElement('h2');
    const child2Title = document.createElement('h2');
    const child3Title = document.createElement('h2');
    const child4Title = document.createElement('h2');
    child1Title.classList.add('drinks-title');
    child2Title.classList.add('drinks-title');
    child3Title.classList.add('drinks-title');
    child4Title.classList.add('drinks-title');

    const child1coffee1 = document.createElement('p');
    const child1coffee2 = document.createElement('p');
    const child1coffee3 = document.createElement('p');
    const child1coffee4 = document.createElement('p');

    const child2coffee1 = document.createElement('p');
    const child2coffee2 = document.createElement('p');
    const child2coffee3 = document.createElement('p');
    const child2coffee4 = document.createElement('p');

    const child3coffee1 = document.createElement('p');
    const child3coffee2 = document.createElement('p');
    const child3coffee3 = document.createElement('p');
    const child3coffee4 = document.createElement('p');

    const child4coffee1 = document.createElement('p');
    const child4coffee2 = document.createElement('p');
    const child4coffee3 = document.createElement('p');
    const child4coffee4 = document.createElement('p');

    title.textContent = 'Drinks';
    content.appendChild(title);

    child1Title.textContent = 'Coffee';
    child2Title.textContent = 'Tea';
    child3Title.textContent = 'Snacks';
    child4Title.textContent = 'Must try';

    child1.appendChild(child1Title);
    child2.appendChild(child2Title);
    child3.appendChild(child3Title);
    child4.appendChild(child4Title);

    child1coffee1.textContent = 'Espresso € 1.5';
    child1coffee2.textContent = 'Cappuccino € 2.5';
    child1coffee3.textContent = 'Americano € 2.0';
    child1coffee4.textContent = 'Mochaccino € 3.0';

    child1.appendChild(child1coffee1);
    child1.appendChild(child1coffee2);
    child1.appendChild(child1coffee3);
    child1.appendChild(child1coffee4);

    contentChild.appendChild(child1);

    child2coffee1.textContent = 'Jasmine Green Tea € 3.5';
    child2coffee2.textContent = 'Earl Grey Black Tea € 3.8';
    child2coffee3.textContent = 'Berry Herbal Infusion € 3.2';
    child2coffee4.textContent = 'Moroccan Mint Tea € 3.6';

    child2.appendChild(child2coffee1);
    child2.appendChild(child2coffee2);
    child2.appendChild(child2coffee3);
    child2.appendChild(child2coffee4);

    contentChild.appendChild(child2);

    child3coffee1.textContent = 'Almond Biscotti €2.50';
    child3coffee2.textContent = 'Chocolate Muffin €3.20';
    child3coffee3.textContent = 'Croissant au Beurre €2.80';
    child3coffee4.textContent = 'Granola Bar €2.40';

    child3.appendChild(child3coffee1);
    child3.appendChild(child3coffee2);
    child3.appendChild(child3coffee3);
    child3.appendChild(child3coffee4);

    contentChild.appendChild(child3);

    child4coffee1.textContent = 'Matcha Latte €4.00';
    child4coffee2.textContent = 'Flat White €3.80';
    child4coffee3.textContent = 'Chai Latte €4.00';
    child4coffee4.textContent = 'Iced Mocha €4.20';

    child4.appendChild(child4coffee1);
    child4.appendChild(child4coffee2);
    child4.appendChild(child4coffee3);
    child4.appendChild(child4coffee4);

    contentChild.appendChild(child4);

    content.appendChild(contentChild);

}