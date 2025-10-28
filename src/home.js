import coffeeImage from "./images/content-coffee-main-foto.png";


export default function mainPage() {
  const image = document.createElement('img');
  image.classList.add('coffeeImage');
  const content = document.querySelector('#content');
  const contentChild = document.createElement('div');
  contentChild.classList.add('contentChild');
  const contentH1 = document.createElement('h1');
  const contentP = document.createElement('p');
  const h1P1Container = document.createElement('div');
  h1P1Container.classList.add('h1P1Container');
  image.src = coffeeImage;
  image.alt = 'Coffee image';

  contentH1.textContent = 'A drop of magic in each cup of coffee';
  contentP.textContent = 'At Magistic Coffee, every cup tells a story. From the first sip to the last swirl of aroma, we blend warmth, craft, and a touch of magic into each brew. Whether you are starting your day or pausing for a moment of calm, our coffee is here to elevate the ordinary into something memorable.'
  h1P1Container.appendChild(contentH1);
  h1P1Container.appendChild(contentP);
  contentChild.appendChild(h1P1Container);
  contentChild.appendChild(image);
  content.appendChild(contentChild);
}
