// Bài 5 – Gộp, sắp xếp và tìm kiếm danh sách tên
const classAInput = document.getElementById("class-a");
const classBInput = document.getElementById("class-b");
const searchInput = document.getElementById("search");
const runButton = document.getElementById("btn-run");
const resultElement = document.getElementById("result");

runButton.addEventListener("click", function () {
    // 1. Tách mỗi ô nhập thành một mảng tên
    const classA = [];
    for (const part of classAInput.value.split(",")) {
        const name = part.trim();
        if (name !== "") {
            classA.push(name);
        }
    }

    const classB = [];
    for (const part of classBInput.value.split(",")) {
        const name = part.trim();
        if (name !== "") {
            classB.push(name);
        }
    }

    if (classA.length === 0 && classB.length === 0) {
        resultElement.textContent = "Vui lòng nhập ít nhất một tên.";
    } else {
        // 2. Gộp hai lớp: concat trả về mảng mới, không đổi classA và classB
        const all = classA.concat(classB);

        // 3. Ba cách sắp xếp, mỗi cách trên một bản sao
        const defaultSorted = all.concat();
        defaultSorted.sort();

        const ignoreCaseSorted = all.concat();
        ignoreCaseSorted.sort(function (s, t) {
            const a = s.toLowerCase();
            const b = t.toLowerCase();
            if (a < b) return -1;
            if (a > b) return 1;
            return 0;
        });

        const vietnameseSorted = all.concat();
        vietnameseSorted.sort(function (a, b) {
            return a.localeCompare(b, "vi");
        });

        let text = "Lớp A (" + classA.length + "): " + classA.toString() + "\n";
        text += "Lớp B (" + classB.length + "): " + classB.toString() + "\n";
        text += "Gộp (" + all.length + "): " + all.join(", ") + "\n\n";
        text += "sort() mặc định:        " + defaultSorted.join(", ") + "\n";
        text += "Không phân biệt hoa/thường: " + ignoreCaseSorted.join(", ") + "\n";
        text += "Theo tiếng Việt:        " + vietnameseSorted.join(", ") + "\n";

        // 4. Tìm kiếm tuần tự trong danh sách đã sắp xếp theo tiếng Việt
        const keyword = searchInput.value.trim().toLowerCase();
        if (keyword !== "") {
            let foundIndex = -1;
            for (let i = 0; i < vietnameseSorted.length; i++) {
                if (vietnameseSorted[i].toLowerCase() === keyword) {
                    foundIndex = i;
                    break;                       // tìm thấy thì dừng
                }
            }
            text += "\nTìm \"" + searchInput.value.trim() + "\": ";
            text += foundIndex === -1
                ? "không có trong danh sách."
                : "đứng thứ " + (foundIndex + 1) + " (chỉ số " + foundIndex + ").";
        }

        resultElement.textContent = text;
    }
});
