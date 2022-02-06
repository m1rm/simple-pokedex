const pokecards= [];

$.getJSON( "../../pokeData.json", function(data) {
    $.each(data['pokemon'], function (index, val) {
        let cardColor = val['type'][0];
        pokecards.push(
            "<div id='" + index + "' class='flex-item " + cardColor + "' >" +
                "<div class='pokecard-flex-container'>" +
                    "<span class='name-number'>" + val['name'] + "</span>" +
                    "<span class='name-number'>#" + val['num'] + "</span>" +
                    "<div class='flex-break'></div>" +
                    "<img src='"+val['img']+"' alt='"+ val['name'] +"-image'>" +
                    "<div class='flex-break'></div>" +
                "</div>" +
                "<div class='pokecard-flex-container'>" +
                    "<span class='type-badge'>"+cardColor+"</span>"+
                "</div>"+
            "</div>");
    });
});

$( function() {
    $.each(pokecards, function(index, pokemon){
        if(index % 3 === 0 && index !== 0) {
            $('.flex-container').append("<div class='flex-break'></div>");
        }
        $('.flex-container').append(pokemon);
    })
});