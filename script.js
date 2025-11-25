function translateNumber() {
    let num = parseInt(document.getElementById("angka").value);
    let result = document.getElementById("result");

    if (num < 1 || num > 1000) {
        result.innerHTML = "Masukkan angka 1 - 1000";
        return;
    }

    result.innerHTML = numberToWords(num);
}

function numberToWords(num) {
    const ones = ["","one","two","three","four","five","six","seven","eight","nine"];
    const teens = ["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
    const tens = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];

    if (num === 1000) return "one thousand";

    let words = "";

    if (num >= 100) {
        words += ones[Math.floor(num / 100)] + " hundred";
        num %= 100;
        if (num > 0) words += " and ";
    }

    if (num >= 20) {
        words += tens[Math.floor(num / 10)];
        if (num % 10 !== 0) words += "-" + ones[num % 10];
    } 
    else if (num >= 10) {
        words += teens[num - 10];
    } 
    else if (num > 0) {
        words += ones[num];
    }

    return words;
}
