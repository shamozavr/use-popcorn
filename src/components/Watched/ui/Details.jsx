import { Spinner } from "../../Spinner";
import { Error } from "../../Error/ui/Error";
import { StarRating } from "../ui/StarRating/StarRating";
import { useGetMovieDescription } from "../model/useGetMovieDescription";
import { useState } from "react";

export function Details({ id }) {
  const [rating, setRating] = useState(0);
  const { description, isLoading, errorMsg } = useGetMovieDescription(id);
  const [added, setAdded] = useState(false);

  if (isLoading) {
    return (
      <div className="spinner-wrapper">
        <Spinner />
      </div>
    );
  } else if (errorMsg) {
    return <Error msg={errorMsg} />;
  }

  return (
    <div className="details">
      <header>
        <button className="btn-back">&larr;</button>
        <img src={description?.Poster} />
        <div className="details-overview">
          <h2>{description?.Title}</h2>
          <p>
            {description?.Released} &bull; {description?.Runtime}
          </p>
          <p>{description?.Genre}</p>
          <p>
            <span>⭐️</span>
            {description?.imdbRating} IMDb rating
          </p>
        </div>
      </header>

      {/* <p>{avgRating}</p> */}

      <section>
        <div className="rating">
          {!added && <StarRating rating={rating} setRating={setRating} />}
          {!added && !!rating && (
            <button
              onClick={() => {
                setAdded(true);
              }}
              className="btn-add"
            >
              + Add to list
            </button>
          )}
          {added && (
            <p>
              You rated with movie {rating} <span>⭐️</span>
            </p>
          )}
        </div>
        <div className="details-overview">
          <p>
            <em>{description?.Plot}</em>
          </p>
          <p>Starring actors: {description?.Actors}</p>
          <p>Directed by: {description?.Director}</p>
        </div>
      </section>
    </div>
  );
}
