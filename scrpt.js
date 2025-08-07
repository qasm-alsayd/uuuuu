function calculate() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let operation = document.getElementById("operation").value;
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        window.alert(" NON ");
        return;
    }

    switch (operation) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "x":
            result = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                window.alert("لا يمكن القسمة على صفر");
                return;
            } else {
                result = num1 / num2;
            }
            break;
    }

    window.alert("النتيجة : " + result);
}