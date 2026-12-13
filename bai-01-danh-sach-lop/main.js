// Bài 1 – Danh sách lớp
const students = ["An", "Bình", "Chi", "Dũng", "Hà"];   // khai báo bằng [ ]

const indexInput = document.getElementById("index");
const nameInput = document.getElementById("new-name");
const listButton = document.getElementById("btn-list");
const viewButton = document.getElementById("btn-view");
const renameButton = document.getElementById("btn-rename");
const resultElement = document.getElementById("result");

// 1. Hiển thị danh sách bằng 3 cách duyệt
listButton.addEventListener("click", function () {
    let text = "Lớp có " + students.length + " học viên\n\n";

    text += "Duyệt xuôi bằng for (có chỉ số):\n";
    for (let i = 0; i < students.length; i++) {
        text += i + ": " + students[i] + "\n";
    }

    text += "\nDuyệt ngược bằng for:\n";
    for (let i = students.length - 1; i >= 0; i--) {
        text += i + ": " + students[i] + "\n";
    }

    text += "\nDuyệt bằng for...of (chỉ lấy giá trị):\n";
    for (const name of students) {
        text += "- " + name + "\n";
    }

    resultElement.textContent = text;
});

// 2. Xem phần tử theo chỉ số
viewButton.addEventListener("click", function () {
    const index = Number(indexInput.value);

    if (indexInput.value === "" || !Number.isInteger(index)) {
        resultElement.textContent = "Vui lòng nhập chỉ số là số nguyên.";
    } else {
        const student = students[index];
        let text = "students[" + index + "] = " + student + "\n";

        if (student === undefined) {
            text += "Chỉ số nằm ngoài phạm vi (hợp lệ từ 0 đến " + (students.length - 1) + ").\n";
        }

        text += "Phần tử đầu: students[0] = " + students[0] + "\n";
        text += "Phần tử cuối: students[" + (students.length - 1) + "] = " + students[students.length - 1];
        resultElement.textContent = text;
    }
});

// 3. Sửa tên tại một chỉ số (gán giá trị cho phần tử)
renameButton.addEventListener("click", function () {
    const index = Number(indexInput.value);
    const newName = nameInput.value.trim();
    const isValidIndex = indexInput.value !== "" && Number.isInteger(index) &&
        index >= 0 && index < students.length;

    if (!isValidIndex) {
        resultElement.textContent = "Chỉ số phải từ 0 đến " + (students.length - 1) + ".";
    } else if (newName === "") {
        resultElement.textContent = "Vui lòng nhập tên mới.";
    } else {
        const oldName = students[index];
        students[index] = newName;
        resultElement.textContent = "Đã sửa students[" + index + "]: " + oldName + " → " + newName +
            "\nDanh sách hiện tại: " + students.join(", ");
    }
});
