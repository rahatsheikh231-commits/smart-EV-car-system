function calculate() {

    let capacity = parseFloat(document.getElementById("capacity").value);
    let current = parseFloat(document.getElementById("current").value);
    let target = parseFloat(document.getElementById("target").value);
    let charger = parseFloat(document.getElementById("charger").value);

    if (isNaN(capacity) || isNaN(current) || isNaN(target)) {
        alert("Please fill in all fields.");
        return;
    }

    if (target <= current) {
        alert("Target battery must be greater than current battery.");
        return;
    }

    let energy = ((target - current) / 100) * capacity;

    let time = energy / charger;

    let cost = energy * 12;

    document.getElementById("energy").innerHTML = energy.toFixed(2);

    document.getElementById("time").innerHTML = time.toFixed(2);

    document.getElementById("cost").innerHTML = cost.toFixed(2);

}
