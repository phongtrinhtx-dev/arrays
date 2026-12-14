// Bài 3 – Hàng đợi tại quầy giao dịch
const queue = [];    // khách đang chờ, phần tử đầu là người được phục vụ tiếp theo
const served = [];   // khách đã được phục vụ

const nameInput = document.getElementById("customer");
const joinButton = document.getElementById("btn-join");
const priorityButton = document.getElementById("btn-priority");
const serveButton = document.getElementById("btn-serve");
const leaveButton = document.getElementById("btn-leave");
const resultElement = document.getElementById("result");

function showQueue(message) {
    let text = message + "\n\nHàng đợi (" + queue.length + " người):\n";

    if (queue.length === 0) {
        text += "(trống)\n";
    } else {
        for (let i = 0; i < queue.length; i++) {
            text += (i + 1) + ". " + queue[i] + (i === 0 ? "  ← đến lượt" : "") + "\n";
        }
    }

    text += "\nĐã phục vụ (" + served.length + "): " + (served.length === 0 ? "chưa có" : served.join(", "));
    resultElement.textContent = text;
}

joinButton.addEventListener("click", function () {
    const name = nameInput.value.trim();
    if (name === "") {
        showQueue("Vui lòng nhập tên khách.");
    } else {
        const length = queue.push(name);              // thêm vào cuối
        showQueue(name + " xếp vào cuối hàng. Hàng có " + length + " người.");
        nameInput.value = "";
    }
});

priorityButton.addEventListener("click", function () {
    const name = nameInput.value.trim();
    if (name === "") {
        showQueue("Vui lòng nhập tên khách.");
    } else {
        const length = queue.unshift(name + " (ưu tiên)");   // thêm vào đầu
        showQueue(name + " được ưu tiên lên đầu hàng. Hàng có " + length + " người.");
        nameInput.value = "";
    }
});

serveButton.addEventListener("click", function () {
    if (queue.length === 0) {
        showQueue("Không có khách nào đang chờ.");
    } else {
        const customer = queue.shift();               // lấy người đầu hàng
        served.push(customer);
        showQueue("Mời " + customer + " đến quầy.");
    }
});

leaveButton.addEventListener("click", function () {
    if (queue.length === 0) {
        showQueue("Không có khách nào đang chờ.");
    } else {
        const customer = queue.pop();                 // người cuối hàng rời đi
        showQueue(customer + " đã rời khỏi hàng.");
    }
});
