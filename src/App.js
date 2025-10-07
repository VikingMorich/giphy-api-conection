import logo from './logo.svg';
import './App.css';
import { useState, useEffect } from 'react';


function App() {
  const pagination = 25;
  const [searchInput, setSearchInput] = useState("");
  const [gifResults, setGifResults] = useState([]);
  const [gifResultsPrinted, setGifResultsPrinted] = useState([]);
  const [offsetGifPagination, setOffsetGifPagination] = useState(0);


  const fetchGifs = async (offset) => {
      const apiKey = "rUHvxzB097gIoAsGwl7ykihlXkZtrYoC";
      let realOffsetPagination = (offset * (pagination + 1));
      const apiMethod = searchInput !== "" ? "search" : "trending";
      const url = `https://api.giphy.com/v1/gifs/${apiMethod}?api_key=${apiKey}${searchInput !== "" ? "&q=" + searchInput : ""}&limit=${pagination}&offset=${realOffsetPagination}&rating=g&lang=en`;
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        console.log(data);
        await setGifResults(data.data)
      } catch (error) {
        console.error("Error fetching GIFs:", error.message);
      }
    };

  

  const viewMoreHandler = () => {
    setOffsetGifPagination(parseInt(offsetGifPagination + 1));
    fetchGifs(offsetGifPagination + 1);
  }
  
  useEffect(() => {
    fetchGifs();
    setGifResultsPrinted(gifResults);
  }, []);

  useEffect(() => {
    setOffsetGifPagination(0);
    fetchGifs(0);
  }, [searchInput])
  
  return (
    <div className="App">
      <h1>GIPHY API CONNECTION</h1>
      <input type="text" placeholder="Search for a GIF" onChange={(e) => setSearchInput(e.target.value)}/>
    
      <div className="gif-container">
        {gifResults && gifResultsPrinted.map((gif) => (
          <div key={gif.id} className="gif-item">
            <img src={gif.images.fixed_height.url} alt={gif.title} />
          </div>
        ))}
      </div>
      
      <div className='more-button' onClick={() => {viewMoreHandler()}}>
        <span>View More</span>
      </div>
    </div>
  );
}

export default App;
