// Bài 2 – Sổ điểm
const PASS_SCORE = 5;

const scores = [];   // mảng rỗng, được giữ giữa các lần bấm nút

const scoreInput = document.getElementById("score");
const addButton = document.getElementById("btn-add");
const removeButton = document.getElementById("btn-remove");
const resultElement = document.getElementById("result");

// Hàm hiển thị danh sách điểm và thống kê – dùng lại sau mỗi thao tác
function showScores(message) {
    let text = message + "\n\n";

    if (scores.length === 0) {
        text += "Chưa có điểm nào.";
    } else {
        let sum = 0;
        let passCount = 0;
        for (const score of scores) {
            sum += score;
            if (score >= PASS_SCORE) {
                passCount++;
            }
        }

        let max = scores[0];
        let min = scores[0];
        let maxIndex = 0;
        for (let i = 1; i < scores.length; i++) {
            if (scores[i] > max) {
                max = scores[i];
                maxIndex = i;
            }
            if (scores[i] < min) {
                min = scores[i];
            }
        }

        text += "Danh sách (" + scores.length + " điểm): " + scores.join(", ") + "\n";
        text += "Tổng: " + sum + "\n";
        text += "Trung bình: " + (sum / scores.length).toFixed(2) + "\n";
        text += "Cao nhất: " + max + " (vị trí " + maxIndex + ")\n";
        text += "Thấp nhất: " + min + "\n";
        text += "Số điểm đạt (>= " + PASS_SCORE + "): " + passCount;
    }

    resultElement.textContent = text;
}

addButton.addEventListener("click", function () {
    const score = Number(scoreInput.value);
    const isValid = scoreInput.value !== "" && score >= 0 && score <= 10;

    if (!isValid) {
        showScores("Điểm phải là số từ 0 đến 10.");
    } else {
        const newLength = scores.push(score);
        showScores("Đã thêm " + score + ". push() trả về độ dài mới: " + newLength);
    }
});

removeButton.addEventListener("click", function () {
    if (scores.length === 0) {
        showScores("Không có điểm nào để xoá.");
    } else {
        const removed = scores.pop();
        showScores("Đã xoá điểm cuối: " + removed);
    }
});
