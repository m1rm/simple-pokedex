const pokecards= [];

$.getJSON( "../../pokeData.json", function(data) {
    $.each(data['pokemon'], function (index, val) {
        pokecards.push("<div id='" + index + "' class='flex-item'>" + val['name'] + "</div>");
    });
});
console.log(pokecards);

$( function() {
    $.each(pokecards, function(index, pokemon){
        $('.flex-container').append(pokemon);
    })

});