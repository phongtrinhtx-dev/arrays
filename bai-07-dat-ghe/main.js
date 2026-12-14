// Bài 7 – Đặt ghế rạp chiếu phim (mảng hai chiều)
const ROW_LABELS = ["A", "B", "C", "D", "E"];
const SEATS_PER_ROW = 8;
const INITIAL_BOOKED = [[0, 0], [0, 1], [2, 3], [2, 4], [4, 7]];   // [dòng, cột] đã bán sẵn
const RANDOM_RATE = 0.3;                                            // 30% ghế khi khởi tạo ngẫu nhiên

const rowSelect = document.getElementById("row");
const seatInput = document.getElementById("seat");
const bookButton = document.getElementById("btn-book");
const cancelButton = document.getElementById("btn-cancel");
const resetButton = document.getElementById("btn-reset");
const randomButton = document.getElementById("btn-random");
const resultElement = document.getElementById("result");

// 1. Tạo mảng hai chiều: mỗi dòng là một mảng mới (true = đã đặt)
const seats = new Array(ROW_LABELS.length);
for (let row = 0; row < ROW_LABELS.length; row++) {
    seats[row] = new Array(SEATS_PER_ROW);
}

function resetSeats() {
    for (let row = 0; row < seats.length; row++) {
        for (let col = 0; col < seats[row].length; col++) {
            seats[row][col] = false;
        }
    }
    for (const position of INITIAL_BOOKED) {
        seats[position[0]][position[1]] = true;
    }
}

function showSeats(message) {
    let text = message + "\n\n    ";
    for (let col = 1; col <= SEATS_PER_ROW; col++) {
        text += col + " ";
    }
    text += "\n";

    let totalFree = 0;
    let bestRow = -1;
    let bestFree = -1;

    for (let row = 0; row < seats.length; row++) {
        let line = ROW_LABELS[row] + "   ";
        let freeInRow = 0;
        for (let col = 0; col < seats[row].length; col++) {
            if (seats[row][col]) {
                line += "X ";
            } else {
                line += ". ";
                freeInRow++;
            }
        }
        text += line + "  (trống " + freeInRow + ")\n";
        totalFree += freeInRow;

        if (freeInRow > bestFree) {
            bestFree = freeInRow;
            bestRow = row;
        }
    }

    // Tìm 2 ghế liền nhau còn trống đầu tiên – dừng cả hai vòng lặp khi tìm thấy
    let pairText = "Không còn 2 ghế liền nhau nào trống.";
    let isPairFound = false;
    for (let row = 0; row < seats.length; row++) {
        for (let col = 0; col < seats[row].length - 1; col++) {
            if (!seats[row][col] && !seats[row][col + 1]) {
                pairText = "2 ghế liền nhau trống đầu tiên: " +
                    ROW_LABELS[row] + (col + 1) + " và " + ROW_LABELS[row] + (col + 2) + ".";
                isPairFound = true;
                break;
            }
        }
        if (isPairFound) {
            break;
        }
    }

    const totalSeats = seats.length * SEATS_PER_ROW;
    text += "\nGhế trống: " + totalFree + "/" + totalSeats +
        " – đã bán: " + (totalSeats - totalFree) + "\n";
    text += "Hàng còn nhiều ghế trống nhất: " + ROW_LABELS[bestRow] + " (" + bestFree + " ghế)\n";
    text += pairText + "\n\nChú thích: X = đã đặt, . = còn trống";
    resultElement.textContent = text;
}

function readSeat() {
    const row = Number(rowSelect.value);
    const seatNumber = Number(seatInput.value);
    const isValid = Number.isInteger(seatNumber) && seatNumber >= 1 && seatNumber <= SEATS_PER_ROW;
    return isValid ? [row, seatNumber - 1] : null;
}

bookButton.addEventListener("click", function () {
    const position = readSeat();
    if (position === null) {
        showSeats("Số ghế phải từ 1 đến " + SEATS_PER_ROW + ".");
    } else {
        const code = ROW_LABELS[position[0]] + (position[1] + 1);
        if (seats[position[0]][position[1]]) {
            showSeats("Ghế " + code + " đã có người đặt.");
        } else {
            seats[position[0]][position[1]] = true;
            showSeats("Đặt ghế " + code + " thành công.");
        }
    }
});

cancelButton.addEventListener("click", function () {
    const position = readSeat();
    if (position === null) {
        showSeats("Số ghế phải từ 1 đến " + SEATS_PER_ROW + ".");
    } else {
        const code = ROW_LABELS[position[0]] + (position[1] + 1);
        if (!seats[position[0]][position[1]]) {
            showSeats("Ghế " + code + " đang trống, không có gì để huỷ.");
        } else {
            seats[position[0]][position[1]] = false;
            showSeats("Đã huỷ ghế " + code + ".");
        }
    }
});

resetButton.addEventListener("click", function () {
    resetSeats();
    showSeats("Đã đặt lại sơ đồ ban đầu.");
});

randomButton.addEventListener("click", function () {
    for (let row = 0; row < seats.length; row++) {
        for (let col = 0; col < seats[row].length; col++) {
            seats[row][col] = Math.random() < RANDOM_RATE;
        }
    }
    showSeats("Đã khởi tạo ngẫu nhiên (khoảng " + RANDOM_RATE * 100 + "% ghế đã bán).");
});

resetSeats();
showSeats("Sơ đồ phòng chiếu");
