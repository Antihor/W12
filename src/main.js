import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay';
import { createGallery, showLoader, hideLoader } from './js/render-fun';

const formRef = document.querySelector('form');

formRef.addEventListener('click', onClick);

function onClick(e) {
  e.preventDefault();

  const query = e.currentTarget.elements.text.value.trim();

  if (!query) {
    iziToast.info({
      title: '',
      message: 'Please, enter your query',
      position: 'topRight',
    });
    return;
  }
  showLoader();

  getImagesByQuery(query)
    .then(data => {
      const images = data.data.hits;
      if (!images || images.length === 0) {
        iziToast.warning({
          title: '',
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'topLeft',
        });
      }
      createGallery(images);
      hideLoader();
      formRef.reset();
    })
    .catch(err =>
      iziToast.error({
        message: `${err}`,
        position: 'topCenter',
      })
    );
}
