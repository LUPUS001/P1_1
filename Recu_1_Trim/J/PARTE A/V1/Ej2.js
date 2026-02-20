document.getElementById("primer-enlace").addEventListener("mouseover", function() {

    document.querySelectorAll("a").forEach(function(enlace) {

        enlace.style.fontSize = "20pt";

    });
});

document.getElementById("primer-enlace").addEventListener("mouseout", function() {

    document.querySelectorAll("a").forEach(function(enlace) {

        enlace.style.fontSize = "12pt";

    });
});