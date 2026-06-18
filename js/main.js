

fetch("https://dummyjson.com/products")
    .then(function (result) {
        return result.json();
    })

    .then ( function (mohamed)  {
    var ali = mohamed.products
    var myText = "";
            for (var i = 0; i < ali.length; i++) {
                var cartoona = `
             <div class="col-md-4 text-center mb-5 ">
                <img src="${ali[i].images[0]}" class='w-100' style="height:350px">
                <h4>${ali[i].title}</h4>
                <h5>${ali[i].category}</h5>
                <h5>price${ali[i].price}$</h5>
                <h5>discountPercentage:${ali[i].discountPercentage}</h5>
                <h6>Rating${ali[i].rating}of 9</h6>
                <h6>${ali[i].id}</h6>
            </div>
            `;
                myText = myText + cartoona;
                document.querySelector(".test").innerHTML = myText;
                 
            }
})

