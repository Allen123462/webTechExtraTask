const lines = document.querySelectorAll('.line');
const range = document.getElementById('yearRange');
const yearValue = document.getElementById('yearValue');



function updateLines() {
    const selectedYear = Number(range.value);
    yearValue.textContent = selectedYear;

    lines.forEach((img) => {
        const lineYear = Number(img.getAttribute('data-year'));
        const shouldShow = !Number.isNaN(lineYear) && lineYear <= selectedYear;
        img.style.display = shouldShow ? 'block' : 'none';
    });
}

range.addEventListener('input', updateLines);
updateLines();