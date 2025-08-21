import { useEffect, useState } from "react";
import "./App.css";
const CAT_ENDPOINT_RANDOM_FACT = "https://catfact.ninja/fact";
// const CAT_ENDPOINT_IMAGE_URL = `https://cataas.com/cat/says/${firstWord}?size=50&color=red&json=true`
const CAT_PREFIX_IMAGE_URL = `https://cataas.com/cat/says/`;
export function App() {
  const [fact, setFact] = useState();
  const [imageUrl, setImageUrl] = useState();
  const [factError, setFactError] = useState();

  // recuperar cita
  useEffect(() => {
    fetch(CAT_ENDPOINT_RANDOM_FACT)
      .then((res) => {
        // TODO: handle error if !res.ok
        // if(!res.ok) throw new Error('Error fecthing fact')
        return res.json();
      })
      .then((data) => {
        const { fact } = data;
        setFact(fact);
      })
    //   .catch((err)=> {
    //     // tanto si hay un error con la respuesta, como con la peticion
    //   });
  }, []);

  // recuperar la imagen cada que tenga una imagen nueva
  useEffect(() => {
    if (!fact) return;
    const firstWord = fact.split(" ")[0];
    const threeFirstWords = fact.split(" ", 3).join(" ");
    // const threeFirstWords = fact.split(' ').slice(0, 3).join(' ')
    console.log(threeFirstWords);

    fetch(`https://cataas.com/cat/says/${firstWord}?json=true`)
      .then((res) => res.json())
      .then((response) => {
        console.log(response);
        // const {url} = response
        setImageUrl(
          `${CAT_PREFIX_IMAGE_URL}${threeFirstWords}?size=40&color=red`
        );
        // console.log(url)
      });
  }, [fact]);

  // useEffect(()=> {
  //     fetch(CAT_ENDPOINT_RANDOM_FACT)
  //     .then(res=> res.json())
  //     .then(data=> {
  //         const {fact} = data
  //         setFact(fact)

  //         const firstWord = fact.split(' ')[0]
  //         const threeFirstWords = fact.split(' ', 3).join(' ')
  //         // const threeFirstWords = fact.split(' ').slice(0, 3).join(' ')
  //         console.log(threeFirstWords)

  //         fetch(`https://cataas.com/cat/says/${firstWord}?json=true`)
  //             .then(res=> res.json())
  //             .then(response=> {
  //                 console.log(response)
  //                 // const {url} = response
  //                 setImageUrl(`${CAT_PREFIX_IMAGE_URL}${threeFirstWords}?size=40&color=red`)
  //                 // console.log(url)
  //             })
  //     })
  // }, [])

  return (
    <main>
      <h1>App de gatitos</h1>
      {fact && <p>{fact}</p>}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`Image extracted using the first
                n words for ${fact}`}
        />
      )}
      {/* <section>
                {fact && <p>{fact}</p>}
                {imageUrl && <img src={imageUrl} alt={`Image extracted using the first
                    n words for ${fact}`} />}
            </section> */}
    </main>
  );
}
