function calculateStuff() {
  var w = screen.width
  var topS = w > 550 ? 100 : 130;
  var topL = w > 550 ? 230 : 200;
  document.getElementById("t1").setAttribute("width", w);
  document.getElementById("t1p").setAttribute("points", "0,0 " + w + ",0 " + w + "," + topS + " 0," + topL);

  document.getElementById("t2").setAttribute("width", w);
  if(w < 451) {
    document.getElementById("t2").setAttribute("style", "top:"+(Math.max(document.body.scrollHeight-300, screen.height-400))+"px");
  }
  document.getElementById("t2p").setAttribute("points", "0,400 " + w + ",400 " + w + ",350 0,250");
}

calculateStuff();

window.onresize = calculateStuff();
