// Images for gallery/thumbnails
const images = [
  'images/chocolate.png','images/vanilla.png','images/orange.png',
  'images/chocolate.png','images/vanilla.png','images/orange.png',
  'images/chocolate.png','images/vanilla.png','images/orange.png',
  'images/chocolate.png'
];

let mainIdx = 0;
function setMainImage(idx) {
  document.getElementById('mainImage').src = images[idx];
  document.querySelectorAll('.thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
  mainIdx = idx;
  updateDots(idx);
}
function updateDots(idx) {
  document.querySelectorAll('.dot').forEach((dot,i) => dot.classList.toggle('active', Math.floor(idx/3) === i));
}
// Thumbnail click
document.querySelectorAll('.thumb').forEach((t,i) => t.onclick = () => setMainImage(i));
// Prev/Next arrows
document.getElementById('prevImage').onclick = () => mainIdx>0?setMainImage(mainIdx-1):null;
document.getElementById('nextImage').onclick = () => mainIdx<images.length-1?setMainImage(mainIdx+1):null;

// Subscription radio group
const purchaseRadios = document.querySelectorAll('.sub-radio input');
purchaseRadios.forEach(radio =>
  radio.addEventListener('change', () => {
    document.querySelectorAll('.sub-radio').forEach(l => l.classList.remove('active'));
    radio.parentElement.classList.add('active');
    // Toggle flavor selectors, included sections
    if (radio.value === 'single') {
      document.getElementById('flavorsOne').style.display = '';
      document.getElementById('flavorsTwo').style.display = 'none';
      document.getElementById('includedSingle').style.display = '';
      document.getElementById('includedDouble').style.display = 'none';
      checkValid();
    } else {
      document.getElementById('flavorsOne').style.display = 'none';
      document.getElementById('flavorsTwo').style.display = '';
      document.getElementById('includedSingle').style.display = 'none';
      document.getElementById('includedDouble').style.display = '';
      checkValid();
    }
  })
);

// Flavors logic (both modes)
function handleFlavorRadios(name) {
  document.querySelectorAll(`input[name='${name}']`).forEach(input => {
    input.addEventListener('change', function(){
      document.querySelectorAll(`input[name='${name}']`).forEach(inp=> 
        inp.parentElement.classList.remove('selected'));
      input.parentElement.classList.add('selected');
      // Change main image to reflect flavor
      if (input.value === 'chocolate') setMainImage(0);
      if (input.value === 'vanilla') setMainImage(1);
      if (input.value === 'orange') setMainImage(2);
      checkValid();
    });
  });
}
handleFlavorRadios('flavor1');
handleFlavorRadios('flavor1dbl');
handleFlavorRadios('flavor2dbl');

// Enable/disable Add to Cart button
function checkValid() {
  const type = document.querySelector('input[name=subType]:checked').value;
  if (type === 'single') {
    if (document.querySelector('input[name=flavor1]:checked')) {
      document.querySelector('.add-to-cart-btn').disabled = false;
      return;
    }
  } else {
    if (document.querySelector('input[name=flavor1dbl]:checked') && document.querySelector('input[name=flavor2dbl]:checked')) {
      document.querySelector('.add-to-cart-btn').disabled = false;
      return;
    }
  }
  document.querySelector('.add-to-cart-btn').disabled = true;
}
checkValid();

// Add to Cart Logic - Show popup confirmation
document.getElementById('productForm').onsubmit = function(e){
  e.preventDefault();
  let msg = '';
  const type = document.querySelector('input[name=subType]:checked').value;
  if (type === 'single') {
    const flavor = document.querySelector('input[name=flavor1]:checked').value;
    msg = `✔ Added "Single Drink" with <strong>${flavor[0].toUpperCase()+flavor.slice(1)}</strong> flavor to cart.`;
  } else {
    const flavor1 = document.querySelector('input[name=flavor1dbl]:checked').value;
    const flavor2 = document.querySelector('input[name=flavor2dbl]:checked').value;
    msg = `✔ Added "Double Drink" with <strong>${flavor1[0].toUpperCase()+flavor1.slice(1)}</strong> & <strong>${flavor2[0].toUpperCase()+flavor2.slice(1)}</strong> flavors to cart.`;
  }
  const popup = document.getElementById('cartMsg');
  popup.innerHTML = msg;
  popup.style.display = 'block';
  setTimeout(()=>{ popup.style.display='none'; }, 2800);
};
