
var backgrounds = document.querySelectorAll(".bg");
 
window.onscroll = function () {
  var scrollPosition = window.pageYOffset;
 
  for (var i = 0; i < backgrounds.length; i++) {
    var speed = 0.3 + i * 0.1; // each one a little faster than the last
    backgrounds[i].style.transform = "translateY(" + scrollPosition * speed + "px)";
  }
};
 