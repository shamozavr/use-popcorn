import { Box } from "../../Box/ui/Box";
import { Error } from "../../Error/ui/Error";
import { List } from "../../List";
import { MovieItem } from "./MovieItem";
import { Spinner } from "../../Spinner";
import { useState } from "react";

export function MovieBlock({
  isLoading,
  error,
  movies,
  activeMovie,
  setIsActiveMovie,
}) {
  return (
    <Box>
      {error && <Error msg={error} />}
      {isLoading && (
        <div className="spinner-wrapper">
          <Spinner />
        </div>
      )}
      <List className="list-movies">
        {movies &&
          movies.map((item) => (
            <MovieItem
              key={item.imdbID}
              movie={item}
              isActive={activeMovie === item.imdbID ? true : false}
              setIsActiveMovie={setIsActiveMovie}
            />
          ))}
      </List>
    </Box>
  );
}
