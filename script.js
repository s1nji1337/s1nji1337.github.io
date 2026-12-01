'use strict';

// Инициализация после загрузки DOM (п. 3)
document.addEventListener('DOMContentLoaded', () => {
    const productSelect = document.getElementById('product');
    const quantityInput = document.getElementById('quantity');
    const calcButton = document.getElementById('calc-btn');
    const resultDiv = document.getElementById('result');

    // Обработчик клика по кнопке (п. 4)
    calcButton.addEventListener('click', () => {
        const price = parseInt(productSelect.value, 10);
        const quantityString = quantityInput.value.trim();

        // Регулярное выражение: только целые положительные числа (п. 5)
        const numberRegex = /^\d+$/;

        // Проверка на корректность ввода
        if (!numberRegex.test(quantityString)) {
            resultDiv.textContent = 'Ошибка: Введите корректное целое положительное число!';
            resultDiv.classList.add('error');
            resultDiv.classList.remove('success');
            return;
        }

        // Преобразование строки в число с помощью parseInt (из методички)
        const quantity = parseInt(quantityString, 10);

        // Проверка на то, что количество больше нуля
        if (quantity <= 0) {
            resultDiv.textContent = 'Ошибка: Количество должно быть больше нуля!';
            resultDiv.classList.add('error');
            resultDiv.classList.remove('success');
            return;
        }

        // Подсчет стоимости (п. 4)
        const totalCost = price * quantity;

        // Вывод результата на страницу
        resultDiv.textContent = `Стоимость заказа: ${totalCost} руб.`;
        resultDiv.classList.remove('error');
        resultDiv.classList.add('success');
    });
});
