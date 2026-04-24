document.addEventListener("DOMContentLoaded", function () {
    const faculties = document.querySelectorAll(".faculty");

    faculties.forEach(faculty => {
        faculty.addEventListener("click", function () {
            const targetPage = faculty.getAttribute("data-url");
            if (targetPage) {
                window.location.href = targetPage; // เปลี่ยนไปหน้าที่กำหนดใน data-url
            }
        });
    });
});



