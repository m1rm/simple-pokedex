import { fetchPokeData } from "./modules/fechtPokeData.mjs"
import { PokeCard } from "./components/PokeCard.js"

customElements.define('poke-card', PokeCard)
addEventListener('DOMContentLoaded', (event) => {
    const parent = document.querySelector('body > main')

    fetchPokeData('./data/starterData.json').then( (pokemons) => {
        let useLocalImage = false
        if (window.location.href.includes('conQuer')) {
            useLocalImage = true
        }

        Object.entries(pokemons).forEach((entry) => {
            const [index, val] = entry;

            let card =
                '<poke-card>' +
                    '<script type="application/json">' +
                        ' { ' +
                            '"index":'  + index + ',' +
                            '"value":' + JSON.stringify(val) + ',' +
                            '"useLocalImage":' + useLocalImage +
                        ' } ' +
                    '</script>' +
                '</poke-card>'

            if (parent) {
                parent.insertAdjacentHTML('beforeend', card)
            }
        })
    })
});



