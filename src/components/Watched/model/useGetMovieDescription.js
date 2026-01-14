import { useEffect, useState } from "react";
import { getMovieDescription } from "../api";


export function useGetMovieDescription(id) {
  const [description, setDescription] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState();

  useEffect(() => {
    setIsLoading(true);

    getMovieDescription(id).then((data) => {
      if (data.Response === 'False') throw new Error(`Cant get description 😥`)
      setDescription(data);
      setIsLoading(false);
    }).catch((err) => {
      console.log(err.message)
      setError(err.message)
    });

    // async function getDescription(id) {
    //   const data = await getMovieDescription(id);
    //   setDescription(data);
    //   setIsLoading(false);
    // }
    // getDescription();

  }, [id]);



  return { description, isLoading, errorMsg: error }
}