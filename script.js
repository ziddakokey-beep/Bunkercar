const businessData = {
  phone: '+7 (922) 359-03-12',
  address: 'Пермь, ул. Газеты Звезда, 58А',
  hours: 'Пн–пт 11:00–21:00, сб–вс выходной',
  photos: ['photos/XXXL.webp', 'photos/XXXL-1.webp', 'photos/XXXL-2.webp', 'photos/XXXL-3.webp', 'photos/XXXL-4.webp', 'photos/XXXL-5.webp', 'photos/XXXL-6.webp']
};

const setOptional = (selector, value, valueSelector) => {
  const block = document.querySelector(selector);
  if (!value) return;
  block.hidden = false;
  if (valueSelector) document.querySelector(valueSelector).textContent = value;
};

if (businessData.phone) {
  const phone = document.querySelector('[data-phone]');
  phone.hidden = false;
  phone.href = `tel:${businessData.phone.replace(/[^+\d]/g, '')}`;
}
setOptional('[data-address]', businessData.address, '[data-address-value]');
setOptional('[data-hours]', businessData.hours, '[data-hours-value]');

if (businessData.photos.length) {
  const gallery = document.querySelector('[data-gallery]');
  businessData.photos.forEach((photo, index) => {
    const image = document.createElement('img');
    image.className = 'gallery-item';
    image.src = photo;
    image.addEventListener('error', () => {
      if (image.dataset.fallbackAttempted) return;
      image.dataset.fallbackAttempted = 'true';
      image.src = photo.split('/').pop();
    });
    image.alt = `Фото шиномонтажа Bunker car ${index + 1}`;
    gallery.appendChild(image);
  });
  document.querySelector('[data-gallery-empty]').hidden = true;
}

