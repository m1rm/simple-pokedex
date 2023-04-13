export class LegacyPokeCard extends HTMLElement {
    constructor () {
        super()
    }

    connectedCallback () {
        if (this.isConnected) {
            const card = this.#processPokeData()
            this.#render(card)
        }
    }

    #processPokeData () {
        const pokedataNode = this.querySelector('script[type="application/json"]')
        if (!pokedataNode) {
            console.log('No card data script/json tag found')
            return ""
        }

        try {
            const data = JSON.parse(pokedataNode.innerHTML)
            return this.#generateHTML(data.index, data.value)
        } catch (e) {
            console.log('Could not parse card data json', e)
        }
    }

    #generateHTML(index, val) {
        let cardColor = val['type'][0];

        return "<div id='" + index + "' class='flex-item " + cardColor + "' >" +
                "<div class='pokecard-flex-container'>" +
                    "<span class='name-number'>" + val.name + "</span>" +
                    "<span class='name-number'>#" + val.num + "</span>" +
                    "<div class='flex-break'></div>" +
                    "<img src='" + val['img'] + "' alt='" + val.name + "-image'>" +
                    "<div class='flex-break'></div>" +
                "</div>" +
                "<div class='pokecard-flex-container'>" +
                    "<span class='type-badge'>" + cardColor + "</span>" +
                "</div>" +
            "</div>"
    }
    #render(card) {
        this.innerHTML = card
    }
 }