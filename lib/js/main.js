$( function() {
    let pokemons = ['one', 'two', 'three'];

    $.each(pokemons, function(index, pokemon) {
        let pokecard = $('<div>',{class: 'flex-item', text: pokemon});
        $('.flex-container').append(pokecard);
    });
});