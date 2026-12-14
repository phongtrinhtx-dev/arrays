// Bài 4 – Sắp xếp dãy số
const numbersInput = document.getElementById("numbers");
const modeSelect = document.getElementById("mode");
const runButton = document.getElementById("btn-run");
const resultElement = document.getElementById("result");

runButton.addEventListener("click", function () {
    // 1. Tách chuỗi thành mảng các chuỗi, rồi chuyển từng phần sang số
    const parts = numbersInput.value.split(",");
    const numbers = [];
    const skipped = [];

    for (const part of parts) {
        const text = part.trim();
        if (text === "") {
            continue;                       // bỏ qua phần rỗng, ví dụ "1,,2"
        }
        const value = Number(text);
        if (Number.isNaN(value)) {
            skipped.push(text);             // không phải số
            continue;
        }
        numbers.push(value);
    }

    if (numbers.length === 0) {
        resultElement.textContent = "Vui lòng nhập ít nhất một số, ngăn cách bằng dấu phẩy.";
    } else {
        // 2. Sao chép mảng trước khi sắp xếp, để giữ nguyên dãy ban đầu
        const result = numbers.concat();
        const mode = modeSelect.value;
        let modeName;

        switch (mode) {
            case "default":
                result.sort();
                modeName = "sort() mặc định";
                break;
            case "asc":
                result.sort(function (a, b) {
                    return a - b;
                });
                modeName = "Tăng dần";
                break;
            case "desc":
                result.sort(function (a, b) {
                    return b - a;
                });
                modeName = "Giảm dần";
                break;
            case "reverse":
                result.reverse();
                modeName = "Đảo ngược thứ tự nhập";
                break;
        }

        let text = "Dãy ban đầu (" + numbers.length + " số): " + numbers.join(", ") + "\n";
        text += "Kết quả – " + modeName + ": " + result.join(", ");
        if (skipped.length > 0) {
            text += "\nĐã bỏ qua (không phải số): " + skipped.join(", ");
        }
        resultElement.textContent = text;
    }
});
