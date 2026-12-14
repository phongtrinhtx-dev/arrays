// Tự luyện 1 – Thống kê và tìm kiếm trong dãy số
const numbersInput = document.getElementById("numbers");
const targetInput = document.getElementById("target");
const analyzeButton = document.getElementById("btn-analyze");
const resultElement = document.getElementById("result");

analyzeButton.addEventListener("click", function () {
    const numbers = [];
    for (const part of numbersInput.value.split(",")) {
        const text = part.trim();
        if (text === "" || Number.isNaN(Number(text))) {
            continue;
        }
        numbers.push(Number(text));
    }

    const target = Number(targetInput.value);
    const hasTarget = targetInput.value.trim() !== "" && !Number.isNaN(target);

    if (numbers.length === 0) {
        resultElement.textContent = "Vui lòng nhập dãy số, ngăn cách bằng dấu phẩy.";
    } else if (!hasTarget) {
        resultElement.textContent = "Vui lòng nhập số cần tìm.";
    } else {
        // 1. Đếm và lấy các vị trí xuất hiện của target
        const positions = [];
        for (let i = 0; i < numbers.length; i++) {
            if (numbers[i] === target) {
                positions.push(i);
            }
        }

        // 2. Giá trị lớn nhất và tất cả vị trí của nó
        let max = numbers[0];
        for (const value of numbers) {
            if (value > max) {
                max = value;
            }
        }
        const maxPositions = [];
        for (let i = 0; i < numbers.length; i++) {
            if (numbers[i] === max) {
                maxPositions.push(i);
            }
        }

        // 3. Mảng mới không có phần tử trùng (giữ thứ tự xuất hiện đầu tiên)
        const unique = [];
        for (const value of numbers) {
            let isDuplicate = false;
            for (const kept of unique) {
                if (kept === value) {
                    isDuplicate = true;
                    break;
                }
            }
            if (!isDuplicate) {
                unique.push(value);
            }
        }

        let text = "Dãy số (" + numbers.length + " phần tử): " + numbers.join(", ") + "\n";
        text += positions.length === 0
            ? "Số " + target + " không xuất hiện trong dãy.\n"
            : "Số " + target + " xuất hiện " + positions.length + " lần, tại chỉ số: " + positions.join(", ") + "\n";
        text += "Lớn nhất: " + max + " (tại chỉ số " + maxPositions.join(", ") + ")\n";
        text += "Sau khi bỏ trùng (" + unique.length + " phần tử): " + unique.join(", ");
        resultElement.textContent = text;
    }
});
