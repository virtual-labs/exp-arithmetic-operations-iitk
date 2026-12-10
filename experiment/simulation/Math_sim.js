// Retrieving the Values for Both the Input Fields
var input_1 = document.getElementById("input_1");
var input_2 = document.getElementById("input_2");

// Retrieving the Button Elements by Id
var btn_1 = document.getElementById("btn_1");
var btn_2 = document.getElementById("btn_2");
var btn_3 = document.getElementById("btn_3");

// Disabling the Start Button initially
document.getElementById("btn_2").disabled = true;

// Function to validate numeric input
function isValidNumber(value) {
    return value.trim() !== "" && Number.isFinite(Number(value));
}

function formatResult(value) {
    return parseFloat(Number(value).toFixed(2)).toString();
}

// Function to prevent invalid number input
function preventInvalidNumberInput(event) {
    var key = event.key;
    var input = event.currentTarget;
    var selectionStart = input.selectionStart;
    var selectionEnd = input.selectionEnd;
    var valueWithoutSelection = input.value.slice(0, selectionStart) + input.value.slice(selectionEnd);
    var allowedKeys = ["Backspace", "Tab", "Enter", "Delete", "ArrowLeft", "ArrowRight", "Home", "End"];

    if (event.ctrlKey || event.metaKey || event.altKey || /^\d$/.test(key) || allowedKeys.indexOf(key) !== -1) {
        return;
    }

    if (key === "." && !valueWithoutSelection.includes(".")) {
        return;
    }

    if (key === "-" && selectionStart === 0 && !valueWithoutSelection.includes("-")) {
        return;
    }

    event.preventDefault();
}

input_1.addEventListener('keydown', preventInvalidNumberInput);
input_2.addEventListener('keydown', preventInvalidNumberInput);

// OnClick event for Submit Button
btn_1.onclick = function() {
    var option = document.getElementById("option").value;

    // Check if the input fields are empty
    if (input_1.value.length == 0 || input_2.value.length == 0) {
        alert("Please Enter a Valid Input !!!");
    }
    // Check if the inputs contain spaces
    else if (input_1.value.trim() === '' || input_2.value.trim() === '') {
        alert("Please Enter a Valid Input !!!");
    }
    // Check if the inputs are valid numbers
    else if (!isValidNumber(input_1.value) || !isValidNumber(input_2.value)) {
        alert("Please enter valid numbers.");
    }
    else {
        // If valid inputs, show relevant section and disable Start button
        if (option == "add1") {
            document.getElementById("add").style.display = "block";
            document.getElementById("btn_2").disabled = false;
            document.getElementById("btn_1").disabled = true;
        } else if (option == "sub1") {
            document.getElementById("sub").style.display = "block";
            document.getElementById("btn_2").disabled = false;
            document.getElementById("btn_1").disabled = true;
        } else if (option == "mul1") {
            document.getElementById("mul").style.display = "block";
            document.getElementById("btn_2").disabled = false;
            document.getElementById("btn_1").disabled = true;
        } else if (option == "div1") {
            document.getElementById("div").style.display = "block";
            document.getElementById("btn_2").disabled = false;
            document.getElementById("btn_1").disabled = true;
        }
    }
};

var i = 0;

// OnClick event for Start Button
btn_2.onclick = function() {
    var v = [1, 2, 3, 4, 5];
    var option = document.getElementById("option").value;
    var value_1 = Number(input_1.value);
    var value_2 = Number(input_2.value);

    if (option == "add1") {
        var c = value_1 + value_2;
        if (v[i] == 1) {
            document.getElementById("1").style.color = "red";
            document.getElementById('r1_1').innerHTML = input_1.value;
            document.getElementById("r1").style.display = "table-cell";
            i++;
        } else if (v[i] == 2) {
            document.getElementById("2").style.color = "red";
            document.getElementById("1").style.color = "black";
            document.getElementById("r2_2").innerHTML = input_2.value;
            document.getElementById("r2").style.display = "table-cell";
            i++;
        } else if (v[i] == 3) {
            document.getElementById("3").style.color = "red";
            document.getElementById("2").style.color = "black";
            document.getElementById("r3").style.display = "table-cell";
            document.getElementById("r3_3").textContent = formatResult(c);
            i++;
        } else if (v[i] == 4) {
            document.getElementById("4").style.color = "red";
            document.getElementById("3").style.color = "black";
            document.getElementById("r5_5").textContent = "The Addition is : " + formatResult(c);
            i++;
        } else if (v[i] == 5) {
            alert('Program Completed');
        }
    }
    else if(option == "sub1") {
        var c = value_1 - value_2;
        if(v[i] == 1) {
            document.getElementById("s1").style.color = "red";
            document.getElementById('r1_1').innerHTML = input_1.value;
            document.getElementById("r1").style.display = "table-cell";
            i++;
        } else if(v[i] == 2) {
            document.getElementById("s2").style.color = "red";
            document.getElementById("s1").style.color = "black";
            document.getElementById("r2_2").innerHTML = input_2.value;
            document.getElementById("r2").style.display = "table-cell";
            i++;
        } else if(v[i] == 3) {
            document.getElementById("s3").style.color = "red";
            document.getElementById("s2").style.color = "black";
            document.getElementById("r3").style.display = "table-cell";
            document.getElementById("r3_3").textContent = formatResult(c);
            i++;
        } else if(v[i] == 4) {
            document.getElementById("s4").style.color = "red";
            document.getElementById("s3").style.color = "black";
            document.getElementById("r5_5").textContent = "The Subtraction is : " + formatResult(c);
            i++;
        } else if(v[i] == 5) {
            alert('Program Completed');
        }
    }
    else if(option == "mul1") {
        var c = value_1 * value_2;
        if(v[i] == 1) {
            document.getElementById("m1").style.color = "red";
            document.getElementById('r1_1').innerHTML = input_1.value;
            document.getElementById("r1").style.display = "table-cell";
            i++;
        } else if(v[i] == 2) {
            document.getElementById("m2").style.color = "red";
            document.getElementById("m1").style.color = "black";
            document.getElementById("r2_2").innerHTML = input_2.value;
            document.getElementById("r2").style.display = "table-cell";
            i++;
        } else if(v[i] == 3) {
            document.getElementById("m3").style.color = "red";
            document.getElementById("m2").style.color = "black";
            document.getElementById("r3").style.display = "table-cell";
            document.getElementById("r3_3").textContent = formatResult(c);
            i++;
        } else if(v[i] == 4) {
            document.getElementById("m4").style.color = "red";
            document.getElementById("m3").style.color = "black";
            document.getElementById("r5_5").textContent = "The Multiplication is : " + formatResult(c);
            i++;
        } else if(v[i] == 5) {
            alert('Program Completed');
        }
    }
    else if(option == "div1") {
        if(value_2 === 0) {
            alert('Division By Zero Not Possible');
            i = 4;
        }
        var c = value_1 / value_2;
        if(v[i] == 1) {
            document.getElementById("d1").style.color = "red";
            document.getElementById('r1_1').innerHTML = input_1.value;
            document.getElementById("r1").style.display = "table-cell";
            i++;
        } else if(v[i] == 2) {
            document.getElementById("d2").style.color = "red";
            document.getElementById("d1").style.color = "black";
            document.getElementById("r2_2").innerHTML = input_2.value;
            document.getElementById("r2").style.display = "table-cell";
            i++;
        } else if(v[i] == 3) {
            document.getElementById("d3").style.color = "red";
            document.getElementById("d2").style.color = "black";
            document.getElementById("r3").style.display = "table-cell";
            document.getElementById("r3_3").textContent = formatResult(c);
            i++;
        } else if(v[i] == 4) {
            document.getElementById("d4").style.color = "red";
            document.getElementById("d3").style.color = "black";
            document.getElementById("r5_5").textContent = "The Division is : " + formatResult(c);
            i++;
        } else if(v[i] == 5) {
            alert('Program Completed');
        }
    }
}

// OnClick event for Reset Button
btn_3.onclick = function() {
    window.location.reload(true);
}
