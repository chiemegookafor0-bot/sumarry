function showSection(sectionId) {
  
  //GET all sections
  let sections =
  document.querySelectorAll(".section");

  //hide all sections
  sections.forEach(function (sec) {
    sec.style.display="none"
  });

  //Show the selected section

  document.getElementById(sectionId).style.display="block";
}
//Show home page first when website loads