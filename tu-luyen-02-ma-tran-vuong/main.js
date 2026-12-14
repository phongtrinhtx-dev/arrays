// Tự luyện 2 – Ma trận vuông
const MAX_SIZE = 10;

const matrixInput = document.getElementById("matrix");
const analyzeButton = document.getElementById("btn-analyze");
const resultElement = document.getElementById("result");

analyzeButton.addEventListener("click", function () {
    // 1. Tách chuỗi: các dòng ngăn cách bằng ";", các số trong dòng ngăn cách bằng ","
    const matrix = [];
    let isValid = true;

    for (const rowText of matrixInput.value.split(";")) {
        if (rowText.trim() === "") {
            continue;
        }
        const row = [];
        for (const cellText of rowText.split(",")) {
            const value = Number(cellText.trim());
            if (cellText.trim() === "" || Number.isNaN(value)) {
                isValid = false;
            }
            row.push(value);
        }
        matrix.push(row);
    }

    // 2. Kiểm tra ma trận vuông: n dòng, dòng nào cũng có n phần tử
    const n = matrix.length;
    if (n === 0 || n > MAX_SIZE) {
        isValid = false;
    }
    for (const row of matrix) {
        if (row.length !== n) {
            isValid = false;
        }
    }

    if (!isValid) {
        resultElement.textContent =
            "Ma trận không hợp lệ: cần n dòng × n cột số (1 ≤ n ≤ " + MAX_SIZE + "), ví dụ 1,2;3,4";
    } else {
        let text = "Ma trận " + n + " × " + n + ":\n";
        for (const row of matrix) {
            text += row.join("\t") + "\n";
        }

        // 3. Tổng hai đường chéo
        let mainDiagonal = 0;
        let antiDiagonal = 0;
        for (let i = 0; i < n; i++) {
            mainDiagonal += matrix[i][i];
            antiDiagonal += matrix[i][n - 1 - i];
        }

        // 4. Ma trận chuyển vị và kiểm tra đối xứng
        const transposed = [];
        let isSymmetric = true;
        for (let i = 0; i < n; i++) {
            transposed[i] = [];
            for (let j = 0; j < n; j++) {
                transposed[i][j] = matrix[j][i];
                if (matrix[i][j] !== matrix[j][i]) {
                    isSymmetric = false;
                }
            }
        }

        text += "\nTổng đường chéo chính: " + mainDiagonal + "\n";
        text += "Tổng đường chéo phụ: " + antiDiagonal + "\n";
        text += "\nMa trận chuyển vị:\n";
        for (const row of transposed) {
            text += row.join("\t") + "\n";
        }
        text += "\n" + (isSymmetric ? "Ma trận đối xứng." : "Ma trận không đối xứng.");
        resultElement.textContent = text;
    }
});
