import './App.css';

function BestPokemon( {dataName, dataNumber, dataPicture} ) {
  return (
        <div class="sixthholder">
          <div class='imageContainerBorder'>
            <div class="imageContainerBest">
              <img class="image" src={dataPicture} alt={dataName} />
              <div class="name1"> {dataName}</div>
            </div>
          </div>
        </div>
        )};
      
  export default BestPokemon;