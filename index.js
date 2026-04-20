// ── Data ──────────────────────────────────────────────────────────────────────
let hannaFruits = [
    {
        fruit: "apple",
        color: "green",
        image: "https://atlas-content-cdn.pixelsquid.com/stock-images/green-apple-1V28Mo6-600.jpg",
        descr: "An apple is a round, edible fruit produced by an apple tree (Malus domestica), a domesticated member of the rose family, and is one of the most widely cultivated tree fruits. Apples are known for their juicy, green or red fruit and are used in various forms, including fresh eating, baking, and making juice, cider, and other products."
    },
    {
        fruit: "pear",
        color: "green",
        image: "tatiana-reusche-PscQl9W1NrI-unsplash.jpg",
        descr: "Pears are fruits produced and consumed around the world, growing on a tree and harvested in late summer into mid-autumn. The pear tree and shrub are a species of genus Pyrus, in the family Rosaceae, bearing the pomaceous fruit of the same name."
    },
    {
        fruit: "mango",
        color: "red",
        image: "https://www.pngplay.com/wp-content/uploads/6/Red-Full-Mango-PNG.png",
        descr: "Mangoes are tropical stone fruits, part of the drupe family, known for their sweet, juicy flesh and are native to Southeast Asia. They are a good source of vitamins A and C, and are enjoyed worldwide."
    }
];

//colorBlock class
// Has 1 initial property: color
// creates and displays a html div block (the color button)
class ColorBlock {
    constructor(color) {
        this.color = color;
        this.render();
    }

    render() {
        // using jQuery to create the div, set its background color via style, and append to #colorPanel
        const $block = $('<div></div>')
            .addClass('color-block')
            .attr('data-color', this.color)
            .css('background-color', this.color);

        $('#colorPanel').append($block);
    }
}

//fruit class
// render() method creates a block with: fruit name, image, description paragraph
class Fruit {
    constructor(data) {
        this.fruit = data.fruit;
        this.color = data.color;
        this.image = data.image;
        this.descr = data.descr;
    }

    render() {
        // using jQuery to build the fruit card elements
        const $card  = $('<div></div>').addClass('fruit-card');
        const $name  = $('<h4></h4>').text(this.fruit);
        const $img   = $('<img>').attr('src', this.image).attr('alt', this.fruit);
        const $descr = $('<p></p>').text(this.descr);

        $card.append($name, $img, $descr);
        return $card;
    }
}

//generate colorbuttons
// using forEach() to loop through the array and create one colorblock per unique color
function generateColorButtons(fruitsArray) {
    const seenColors = [];

    fruitsArray.forEach(function (item) {
        if (!seenColors.includes(item.color)) {
            seenColors.push(item.color);
            new ColorBlock(item.color);   // constructor calls render() and appends to #colorPanel
        }
    });
}

//generate buttons on page load
generateColorButtons(hannaFruits);

//jQuery event delegation
//listen on #colorPanel for clicks on any .color-block child
$('#colorPanel').on('click', '.color-block', function () {
    const selectedColor = $(this).data('color');

    //highlight clicked button with shadow and remove shadow from others (jQuery style change)
    $('.color-block').removeClass('active');
    $(this).addClass('active');

    //clear the fruit section and populate with matching fruit instances
    $('#fruitDesc').empty();

    hannaFruits.forEach(function (item) {
        if (item.color === selectedColor) {
            const fruitObj = new Fruit(item);
            $('#fruitDesc').append(fruitObj.render());
        }
    });
});