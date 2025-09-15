//APIS PRACTICE

console.log('testing testing!')

const image = document.getElementById('image')

// asynchronous - 'do this code when you can'

async function fetchData(){
  //we make it async because we don't know how long the request will take to finish
  //fetch means - make a request to this URL
  //aait is the part that says 'come back to this later'
  //this first part only starts the request - to get something called 'headers'
const response = await fetch (`https://pokeapi.co/api/v2/pokemon/pikachu`)



//get the actual data
//read the stream given to us.

const data = await response.json()

console.log(data)

image.src = data.sprites.other['official-artwork'].front_defalt
console.log(data.sprites.other['official-artwork'].front_defalt)
}


fetchData()