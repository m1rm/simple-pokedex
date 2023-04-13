export class PokeCard extends HTMLElement {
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
            return this.#generateHTML(data.index, data.value, data.useLocalImage)
        } catch (e) {
            console.log('Could not parse card data json', e)
        }
    }

    #generateHTML(index, val, useLocalImage = false) {
        let cardColor = val['type'][0];
        let imageSource = val['img']
        if (useLocalImage) {
            imageSource = "assets/images/" + val['num'] + ".webp"
        }

        return "<div id='" + index + "' class='container " + cardColor + "' >" +
                "<div class='card'>" +
                    "<div class='card-header'>" +
                        "<span class='name-number'>" + val.name + "</span>" +
                        "<span class='name-number'>#" + val.num + "</span>" +
                    "</div>" +
                    "<div class='card-content'>" +
                        "<img src='" + imageSource + "' alt='" + val.name + "-image' height='125'>" +
                        "<div class='pokemon-description'>" + val.description + "</div>" +
                    "</div>" +
                "</div>" +
                "</div>"
    }
    #render(card) {
        this.innerHTML = card
    }
 }