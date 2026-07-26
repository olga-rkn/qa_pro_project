"use strict";
/**
Перед вами список полів. Це можна сказати пряме посилання на кожне із полів форми.
Якщо ви додасте до змінної .value (fineNumber.value) то отримаєте значення
яке зберігається в цьому полі.
 */
let fineNumber = document.getElementById("fineNumber").value;
let passport = document.getElementById("passport").value;
let creditCardNumber = document.getElementById("creditCardNumber").value;
let cvv = document.getElementById("cvv").value;
let amount = document.getElementById("amount").value;
let buttonSubmit = document.getElementById("payFine");

//Ця зміна містить всі дані які в нас зберігаються у файлі data
let DB = data.finesData;


/*Вам необхідно реалізувати наступний функціонал.
Зробити валідацію до всіх полів
1. Номер та сума повинні бути однакові як в існуючого штрафу - якщо ні видавати
alert "Номер не співпадає" або "Сума не співпадає"*/
function checkNumberAmount() {
    let getFine = DB.filter((fine) => fine.номер == fineNumber && fine.сума == amount);
    if (getFine) return true;
    else alert("Номер або Сума не співпадає");
}


/*2. Паспортні дані у форматі - перші дві літери укр алфавіту, та 6 цифр.
Якщо не співпадає то видавати alert "Не вірний паспортний номер"*/
function checkPassport() {
    const pattern = /^[А-Я]{2}[0-9]{6}$/;
    if (pattern.test(passport)) return true;
    else alert("Не вірний паспортний номер");
}

/*3. Номер кредитної карки 16 цифр -
якщо не співпадає то видавати alert "Не вірна кредитна картка"*/
function checkCreditCard() {
    const pattern = /^[0-9]{16}$/;
    if (pattern.test(creditCardNumber)) return true;
    else alert("Не вірна кредитна картка");
}

/*4. cvv 3 цифри - якщо не співпадає то видавати alert "Не вірний cvv".*/
function checkCvv() {
    const pattern = /^[0-9]{3}$/;
    if (pattern.test(cvv)) return true;
    else alert("Не вірний cvv");
}

/*Якщо валідація проходить успішно, то виконати оплату,
 тобто вам потрібно видалити обєкт з DB
 */
buttonSubmit.addEventListener('click',payFine);
function payFine(){
    /*if (checkNumberAmount() && checkPassport() && checkCreditCard() && checkCvv()) {
        const index_of_fine = DB.findIndex(fine => fine.номер === fineNumber && fine.сума == amount);
        console.log(index_of_fine);
        if (index_of_fine > -1) {
            DB.splice(index_of_fine, 1);
        }
    }*/

    if (checkNumberAmount() && checkPassport() && checkCreditCard() && checkCvv()) {
        for (let i = 0; i < DB.length; i++) {
            if (DB[i].номер === fineNumber && DB[i].сума == amount) {
                console.log(DB[i]);
                DB.splice(i, 1);
                i--;
            }
        }
    console.log(DB);
    }
}