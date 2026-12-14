// Tự luyện 3 – Tam giác Pascal (mảng răng cưa)
const MAX_ROWS = 15;

const rowsInput = document.getElementById("rows");
const buildButton = document.getElementById("btn-build");
const resultElement = document.getElementById("result");

buildButton.addEventListener("click", function () {
    const n = Number(rowsInput.value);
    const isValid = rowsInput.value !== "" && Number.isInteger(n) && n >= 1 && n <= MAX_ROWS;

    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập số dòng từ 1 đến " + MAX_ROWS + ".";
    } else {
        // 1. Xây dựng tam giác: dòng i có i + 1 phần tử
        const triangle = [];
        for (let i = 0; i < n; i++) {
            triangle[i] = [];
            for (let j = 0; j <= i; j++) {
                if (j === 0 || j === i) {
                    triangle[i][j] = 1;                                    // hai đầu dòng
                } else {
                    triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j];
                }
            }
        }

        // 2. Hiển thị và tính tổng từng dòng
        let text = "";
        let elementCount = 0;
        for (let i = 0; i < triangle.length; i++) {
            let rowSum = 0;
            for (const value of triangle[i]) {
                rowSum += value;
            }
            elementCount += triangle[i].length;
            text += "Dòng " + i + ": " + triangle[i].join(" ") + "   (tổng = " + rowSum + ")\n";
        }

        text += "\nSố dòng: " + triangle.length + " – tổng số phần tử: " + elementCount;
        text += "\nDòng cuối có " + triangle[n - 1].length + " phần tử.";
        resultElement.textContent = text;
    }
});
