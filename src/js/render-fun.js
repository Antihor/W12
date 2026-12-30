import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const galRef = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({
  selector: 'a.link',
  loop: true,
});

export function createGallery(images) {
  clearGallery();
  const markup = images
    .map(image => {
      return `
      <li class='gallery-item'>
      <a class='link' href=${image.largeImageURL} >
        <img class='img' src=${image.webformatURL} alt=${image.tags} /></a>
        <div class='wrap'>
        <p class='txt'>Likes: ${image.likes}</p>
        <p class='txt'>Views: ${image.views}</p>
        <p class='txt'>Comments: ${image.comments}</p>
        <p class='txt'>Downloads: ${image.downloads}</p>
        </div>
      
        </li>
    `;
    })
    .join('');

  galRef.innerHTML = markup;

  lightbox.reload();
}

function clearGallery() {
  galRef.innerHTML = '';
}

export function showLoader() {
  loader.classList.remove('hidden');
}

export function hideLoader() {
  loader.classList.add('hidden');
}
