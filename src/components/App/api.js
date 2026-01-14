// const API_KEY = '2bcdf868'
// const API_KEY = 'b1212e3a'


// export async function getMovies(query) {
//   // https://www.omdbapi.com/?apikey=${KEY}&s=${query}
//   try {
//     const resp = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)

//     if (!resp.ok) throw new Error("Request Error");

//     const data = await resp.json();

//     if (data.Response === 'False') throw new Error(`${data.Error} 😥`)

//     return data;

//   } catch (error) {
//     alert(error)
//   }
// }

// export async function getMovies(query, controller, setIsError, setIsLoading) {
//   // https://www.omdbapi.com/?apikey=${KEY}&s=${query}
//   try {
//     setIsLoading(true)
//     setIsError(false);
//     const resp = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`, {
//       signal: controller.signal
//     })

//     if (!resp.ok) throw new Error("Request Error");

//     const data = await resp.json();

//     setIsLoading(false);

//     if (data.Response === 'False') throw new Error(`${data.Error} 😥`)

//     return data;

//   } catch (error) {
//     if (error.name === "AbortError") {
//       console.log('предыдущий запрос отменен');
//     } else {
//       setIsError(true)
//     }
//   }
// }

export async function getMovies(query, controller) {
  const resp = await fetch(`/api?apikey=${import.meta.env.VITE_API_KEY}&s=${query}`, {
    signal: controller.signal
  })
  return await resp.json();
}