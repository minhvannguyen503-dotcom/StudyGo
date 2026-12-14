
// LẤY TẤT CẢ MENU
const links = document.querySelectorAll(".nav-link");

// XÁC ĐỊNH TRANG HIỆN TẠI
const currentPage = window.location.pathname.split("/").pop();

// CẬP NHẬT MENU ACTIVE
links.forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }

});
