import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectFilteredPhotos,
  toggleFavorite,
  editPhotoCaption,
} from "../photos.slice";

export default function PhotosList() {
  const photos = useSelector(selectFilteredPhotos);
  const dispatch = useDispatch();

  const handleFavorite = (id) => {
    dispatch(toggleFavorite(id));
  };

  const handleCaptionChange = (id, caption) => {
    dispatch(
      editPhotoCaption({
        id,
        caption,
      })
    );
  };

  return (
    <div>
      {photos.map((photo) => (
        <div key={photo.id}>
          <img src={photo.url} alt={photo.caption} />
          <p>{photo.caption}</p>
          <button onClick={() => handleFavorite(photo.id)}>
            {photo.isFavorite ? "Unfavorite" : "Favorite"}
          </button>
          <input
            type="text"
            value={photo.caption}
            onChange={(event) =>
              handleCaptionChange(photo.id, event.target.value)
            }
          />
        </div>
      ))}
    </div>
  );
}