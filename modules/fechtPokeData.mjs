export const fetchPokeData = async function(file) {
    const res = await fetch(file)
    const rawData = await res.json()
    return rawData.pokemon
}