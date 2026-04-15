function openPage(pageName, elmnt) {
    // Hide all tab contents
    const tabcontent = document.getElementsByClassName("tabcontent");
    for (let i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // Remove active class from all buttons
    const tablinks = document.getElementsByClassName("tablink");
    for (let i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    // Show selected tab
    document.getElementById(pageName).style.display = "block";
    elmnt.classList.add("active");
}

// Open first tab on page load
document.getElementById("defaultOpen").click();