
function opentab(tabname) {
    const tablinks = document.querySelectorAll(".tab-links");
    const tabcontents = document.querySelectorAll(".tab-contents");

    tablinks.forEach(function(link) {
        link.classList.remove("active-link");
    });

    tabcontents.forEach(function(content) {
        content.classList.remove("active-tab");
    });

    document.getElementById(tabname).classList.add("active-tab");

    event.currentTarget.classList.add("active-link");
}
