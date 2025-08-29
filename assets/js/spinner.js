console.clear(); // Start with a clean console on refesh

const circles = document.querySelectorAll(".circle");
const angleIncrement = 360 / circles.length;

let current = 0;
let autoplay = true;

function rotate(circle, index) {
    current = index;
    //alert(current);

    const q = gsap.utils.selector(circle);
    $(".circle path").removeClass("Activewing");
    let interval = 1;
    // Clear stying all items
    //clearTimeout(mytime);
    gsap.to(".circle text", {
        fill: "#000"
    });
    //  gsap.to(".circle path", { strokeWidth: "0px"});
    //gsap.to(".circle g path", { fill: "rgb(240, 240, 240)"});
    gsap.to(".circle g g g path", {
        fill: "rgb(240, 240, 240)"
    });
    //gsap.to(q("path").removeClass("Activewing"));

    // Set styling current item
    $(this).addClass("Activewing")
    //alert(this).attr('class');
    // gsap.to(q("path"), {strokeWidth: "1px"});
    //gsap.to(q(".circle g path"), {fill: "#ff0c5c"});
    gsap.to(q(".circle g g g path"), {
        fill: "#ff0c5c"
    });
    // gsap.to(q("path"), {stroke: "#eee"});

    gsap.to(q("text"), {
        fill: "#FFF"
    });
    //gsap.to(q("path").addClass("Activewing"));
    //alert(interval);

    modes = "";
    //alert(interval);
    // Rotate to nearst point
    gsap.to(".wheel", {
        rotation: index * angleIncrement + "_short", // make it always go in the shortest direction
        duration: 1,
        ease: "power1.inOut",
        transformOrigin: "center center"
    });
}



var mWheel = document.getElementById('m-wheel');
//var wheelCat = svgCat.getElementById('tooltip');
var wheelBlade = mWheel.getElementsByClassName('whlbld');
var BldsTxt = mWheel.getElementsByClassName('txtholder');
var dataholder = document.getElementsByClassName('sq');




circles.forEach(function(circle, index) {
    console.warn(index);
    circle.addEventListener("click", function() {
        // Get scope to current cirle
        const q = gsap.utils.selector(circle);

        // Clear stying all items
        gsap.to(".circle text", {
            fill: "#000"
        });
        gsap.to(".circle path", {
            strokeWidth: "1px"
        });
        gsap.to(q("text"), {
            fill: "#000"
        });
        gsap.to(".circle path", {
            fill: "#fff"
        });
        //gsap.to(".circle text", { fill: "#000"});
        //gsap.to(".circle path").removeClass("activeTab");

        // Set styling current item
        gsap.to(q("path"), {
            strokeWidth: "0px"
        });
        gsap.to(q("path"), {
            fill: "#EF4563"
        });
        gsap.to(q("path"), {
            fill: "#EF4563",
        });
        gsap.to(q("text"), {
            fill: "#fff"
        });
        gsap.to(q("text"), {
            fill: "#FFF"
        });


        autoplay = false;
        gsap.to(dataholder, {
            visibility: ""
        });
        gsap.to(dataholder, {
            opacity: ""
        });
        rotate(circle, index);

        //gsap.to(".circle text", { fill: "#fff"});
        //gsap.to(".circle text", { fill: "#FFF"});
        //gsap.to(".circle path").addClass("activeTab");

        // Rotate to nearst point
        gsap.to(".wheel", {
            rotation: (index * angleIncrement) + 0 + "_short", // make it always go in the shortest direction
            duration: 1,
            ease: "power1.inOut",
            transformOrigin: "center center",
        });
    });
});


//alert(wheelBlade.length)
//wheelBlade[current].css("fill", "yellow");
function autoRotate() {
    //alert(angleIncrement);
    gsap.to(".wheel", {
        rotation: `+=${angleIncrement}`,
        transformOrigin: "center center",
        /*trokeWidth: "5px",
        stroke: "red",*/
        onComplete: () => {
            //$('.circle').addClass("hhhh");
            //alert(current)
            if (current == 20) {
                current = 0;
            } else {
                // alert("not 15")
            }
            //alert(wheelBlade[current])     
            //alert(wheelBlade)      
            gsap.to(wheelBlade, {
                fill: "#fff"
            });
            gsap.to(BldsTxt, {
                fill: "#000"
            });

            gsap.to(dataholder, {
                visibility: "hidden"
            });
            gsap.to(wheelBlade[current], {
                fill: "#ff0c5c"
            });
            gsap.to(BldsTxt[current], {
                fill: "#fFF"
            });
            gsap.to(dataholder[current], {
                visibility: "visible"
            });
            gsap.to(dataholder[current], {
                opacity: "1"
            });
            // gsap.to("#square1", {display:"1"});    
            //gsap.to(dataholder, {display:"none"});    
            //$("#square1").css("display","block")


            current++;
            if (autoplay) {
                gsap.delayedCall(5, autoRotate); // Call this function again 1 second later
                //$('.circle').removeClass("hhhh")

            }
        }
    });
}

autoRotate();



$(document).ready(function() {
    $('.circle').click(function() {
        //    $('.wheel g path').removeClass('activeTab');
        var relation = $(this).data('relation');
        var squareReltedToClick = $("#content").find('#' + relation);
        $('.sq').removeClass('active');
        squareReltedToClick.addClass('active');
        //  $(this).addClass('activeTab');
        // var bgColor = $(this).css('fill');
        //$('.sq').css('background-color', bgColor);    
    });
});
//alert(circles.length)

let modes = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"];
let interval = 500; //one second
modes.forEach((mode, index) => {

    var mytime = setTimeout(() => {
        //  alert(mode)
        //var sect = mode.substring(1, 2);
        //   alert(sect)     


        //$(".wheel g path").removeClass("Activewing");
        //$(".wheel g text").removeClass("whtTxt");
        //$("#content div").removeClass("active");
        //$("#"+mode+" path").addClass("Activewing");
        //$("#"+mode+" text").addClass("whtTxt");
        //$("#square"+mode).addClass("active") 
        //gsap.to(q("path"), {strokeWidth: "1px"});   


        /*gsap.to(q("path"), {fill: "#EB7929"});
        gsap.to(q("path"), {stroke: "red"});*/


    }, index * interval)
})
// }