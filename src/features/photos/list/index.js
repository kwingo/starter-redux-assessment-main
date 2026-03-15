import { useSelector, useDispatch } from 'react-redux';
import { removePhoto } from '../photos.slice';
import { selectFilteredPhotos } from '../photos.slice';
import { toggleFavorite } from '../photos.slice';
import { editPhotoCaption } from '../photos.slice';
  // Task 7: Import the `removePhoto()` action creator from the photos slice
  selectAllPhotos,
  // Task 13: Import the `selectFilteredPhotos()` selector from the photos slice
  // Task 24: Import the `toggleFavorite()` action creator from the photos slice
  // Task 28: Import the `editPhotoCaption()` action creator from the photos slice
}

export default function PhotosList() {
  const photos = useSelector(selectFilteredPhotos);
  // Task 14: Call `useSelector()` below with `selectFilteredPhotos` instead of `selectAllPhotos`
  const photos = useSelector(selectAllPhotos);
  const dispatch = useDispatch();
  // Task 8: Store a reference to the Redux store's dispatch method in a variable called `dispatch`

  function handleDeleteButtonClick(id) {
    const dispatch = removePhoto(id);
    // Task 9: Dispatch the `removePhoto()` action creator, passing in the id
  }

  function handleToggleFavorite(id) {
    dispatch(toggleFavorite(id))
  }
  // Task 25: Create a `handleToggleFavorite()` function that dispatches the `toggleFavorite()` action with the photo id
function handleEditCaption(id, newCaption) {
  dispatch(editPhotoCaption({ id, newCaption }));
}
  // Task 29: Create a `handleEditCaption()` function that dispatches the `editPhotoCaption()` action with id and newCaption

  const photosListItems = photos.map(({ id, caption, imageUrl }) => (
    <li key={id}>
      <img alt={caption} src={imageUrl} />
      <div>
        <p>{caption}</p>
        {/* Task 23: Add a button to toggle favorite status with data-testid={`${id}-favorite-button`} and call handleToggleFavorite() */}
        <button
          data-testid={`${caption}-button`}
          onClick={() => handleToggleFavorite(id)}>
          Delete
        </button>
        {/* Task 27: Add a button to edit caption with data-testid={`${id}-edit-button`} - for now use window.prompt() to get new caption and call handleEditCaption() */
      <button
        data-testid={`${caption}-edit-button`}
        onClick={() => {
          const newCaption = window.prompt('Enter new caption:');
          if (newCaption) {
            handleEditCaption(id, newCaption);
          }
      </div>
    </li>
  ));

  return photosListItems.length > 0 ? (
    <ul>{photosListItems}</ul>
  ) : (
    <h3>No doggies to display...</h3>
  );
}
