import './App.css';
import  PokemonDropdown  from "./front"
// import GetBestInfo from './getBestInfo'
import handleButtonClick from './sendButton'
import { statData } from './Stats';
import getRandomData from './sendRandTeam';
import { useState } from'react'
import BestPokemon from './frontBest';


function App() {
  const [bestPokemonArray, setBestPokemonArray] = useState([]);
  const [RandTeam, setRandTeam] = useState();

// Finding a key in a statData by the name of the pokemon.
async function findKeyByValue(obj, value) {
  return new Promise((resolve, reject) => {
    Object.keys(obj).forEach(key => {
      if (obj[key]["Name"] === value) {
        resolve(key);
      }
    });
    reject(new Error("Key not found"));
  });
}

// Define a function to receive random team data
  async function handleTeamDataRandom() {
    setBestPokemonArray([]);
    try {
      const result = await  getRandomData();
      setRandTeam(result)
      } catch (error) {
        console.error('Error fetching data in App.js:', error);
      }
  }

  async function handleTeamDataLoaded() {
    try {
      const button = document.getElementById('submitButton');
      if (button) {
        button.style.backgroundColor = 'green';
      }
      const result = await handleButtonClick();
      console.log("RESULT from handleButtonClick: ", result);
      if (button) {
        button.style.backgroundColor = '#e75c37';
      }
      await processResultElements(result);
      // Making Best Pokemon Blocks dynamicly
      
    } catch (error) {
      console.error('Error in handleTeamDataLoaded:', error);
    }
  }
  
  async function processResultElements(elements) {
    const resolvedPokemon = [];
    for (const element of elements) {
      try {
        console.log("Processing element:", element);
        const value = await findKeyByValue(statData, element);
        console.log("VALUE:", value);
        resolvedPokemon.push({
          name: statData[value]["Name"],
          id: statData[value]["ID"],
          image: `pkmnSprites/pkmn${statData[value]["ID"]}.png`
        });
      } catch (error) {
        console.error("Error processing element:", error);
      }
    }
    console.log("BEST POKEMON ARRAY:", resolvedPokemon);
    setBestPokemonArray(resolvedPokemon);
  }
  

  return (
    <div className="App">
      <h1 class="header">Pokemon Decider</h1>
    
          <div class="dropdownBack">
            <PokemonDropdown label="1" Data={RandTeam}/> 
            <PokemonDropdown label="2" Data={RandTeam}/> 
            <PokemonDropdown label="3" Data={RandTeam}/> 
            <PokemonDropdown label="4" Data={RandTeam}/> 
            <PokemonDropdown label="5" Data={RandTeam}/>
          </div>

          <div class="bestPokemon">
            <div class="buttonRow">
              <button class="Button" id ="8" onClick={handleTeamDataRandom}>Random</button>
              <button class="Button" id ="submitButton" onClick={handleTeamDataLoaded}>Submit</button>
              <div id="elementContainer">
                {bestPokemonArray.map((pokemon, index) => (
                  <BestPokemon
                    key={`${pokemon.id}-${index}`}
                    dataName={pokemon.name}
                    dataNumber={pokemon.id}
                    dataPicture={pokemon.image}
                  />
                ))}
              </div>
            </div>
            <div>

            </div>
        </div>
    </div>
  );
}

export default App;
