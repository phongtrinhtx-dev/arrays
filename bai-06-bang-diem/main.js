// Bài 6 – Bảng điểm học viên (mảng hai chiều)
const subjects = ["Toán", "Lý", "Hoá"];
const students = ["An", "Bình", "Chi"];
const scores = [
    [8, 7, 9],
    [6, 9, 7],
    [10, 8, 8]
];

const nameInput = document.getElementById("name");
const mathInput = document.getElementById("math");
const physicsInput = document.getElementById("physics");
const chemistryInput = document.getElementById("chemistry");
const addButton = document.getElementById("btn-add");
const resultElement = document.getElementById("result");

function showTable(message) {
    let text = message + "\n\n";

    // 1. Tiêu đề bảng
    text += "Tên\t" + subjects.join("\t") + "\tTB\n";

    // 2. Mỗi dòng: điểm từng môn và trung bình của học viên (duyệt theo dòng)
    let bestIndex = -1;
    let bestAverage = -Infinity;

    for (let i = 0; i < scores.length; i++) {
        let sum = 0;
        for (let j = 0; j < scores[i].length; j++) {
            sum += scores[i][j];
        }
        const average = sum / scores[i].length;
        text += students[i] + "\t" + scores[i].join("\t") + "\t" + average.toFixed(2) + "\n";

        if (average > bestAverage) {
            bestAverage = average;
            bestIndex = i;
        }
    }

    // 3. Trung bình từng môn (duyệt theo cột)
    text += "TB môn";
    for (let j = 0; j < subjects.length; j++) {
        let columnSum = 0;
        for (let i = 0; i < scores.length; i++) {
            columnSum += scores[i][j];
        }
        text += "\t" + (columnSum / scores.length).toFixed(2);
    }

    text += "\n\nHọc viên có điểm TB cao nhất: " + students[bestIndex] +
        " (" + bestAverage.toFixed(2) + ")";
    text += "\nĐiểm Lý của " + students[1] + ": scores[1][1] = " + scores[1][1];
    resultElement.textContent = text;
}

addButton.addEventListener("click", function () {
    const name = nameInput.value.trim();
    const inputs = [mathInput, physicsInput, chemistryInput];
    const newRow = [];
    let isValid = name !== "";

    for (const input of inputs) {
        const value = Number(input.value);
        if (input.value === "" || value < 0 || value > 10) {
            isValid = false;
            break;
        }
        newRow.push(value);
    }

    if (!isValid) {
        showTable("Vui lòng nhập tên và điểm 3 môn (từ 0 đến 10).");
    } else {
        students.push(name);
        scores.push(newRow);            // thêm một dòng mới vào mảng hai chiều
        showTable("Đã thêm " + name + ". Bảng có " + scores.length + " dòng × " + subjects.length + " cột.");
    }
});

showTable("Bảng điểm ban đầu");
