const pokecards= [];

$.getJSON( "../../pokeData.json", function(data) {
    $.each(data['pokemon'], function (index, val) {
        pokecards.push(
            "<div id='" + index + "' class='flex-item'>" +
                "<div class='pokecard-flex-container'>" +
                    "<span>" + val['name'] + "</span>" +
                    "<span>#" + val['num'] + "</span>" +
                    "<div class='flex-break'></div>" +
                    "<img src='"+val['img']+"' alt='"+ val['name'] +"-image'>" +
                "</div>" +

            "</div>");
    });
});
console.log(pokecards);

$( function() {
    $.each(pokecards, function(index, pokemon){
        if(index % 3 === 0 && index !== 0) {
            $('.flex-container').append("<div class='flex-break'></div>");
        }
        $('.flex-container').append(pokemon);
    })
});