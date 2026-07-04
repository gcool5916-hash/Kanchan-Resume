function downloadPDF() {

    const resume = document.querySelector(".resume-container");

    const opt = {
        margin: 0,
        filename: "Kanchan_Yadav_Resume.pdf",

        image: {
            type: "png",
            quality: 1
        },

        html2canvas: {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: "#020617",
            scrollX: 0,
            scrollY: 0,
            windowWidth: resume.scrollWidth,
            windowHeight: resume.scrollHeight
        },

        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait",
            compress: true
        },

        pagebreak: {
            mode: []
        }
    };

    html2pdf()
        .set(opt)
        .from(resume)
        .save();

}