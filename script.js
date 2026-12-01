'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const quantityInput = document.getElementById('quantity');
    const radioButtons = document.querySelectorAll('input[name="serviceType"]');
    const optionsContainer = document.getElementById('options-container');
    const optionSelect = document.getElementById('serviceOption');
    const propertyContainer = document.getElementById('property-container');
    const propertyCheckbox = document.getElementById('serviceProperty');
    const resultDisplay = document.getElementById('result');

    const basePrices = {
        'type1': 1000,
        'type2': 2000,
        'type3': 3000
    };

    function updateVisibility() {
        const selectedType = document.querySelector('input[name="serviceType"]:checked').value;
        optionsContainer.classList.add('hidden');
        propertyContainer.classList.add('hidden');
        
        optionSelect.value = '0';
        propertyCheckbox.checked = false;

        if (selectedType === 'type2') {
            optionsContainer.classList.remove('hidden');
        } else if (selectedType === 'type3') {
            propertyContainer.classList.remove('hidden');
        }
    }

    function calculateTotal() {
        let quantity = parseInt(quantityInput.value, 10);
        if (isNaN(quantity) || quantity < 1) {
            quantity = 1;
        }

        const selectedType = document.querySelector('input[name="serviceType"]:checked').value;
        let totalPrice = basePrices[selectedType];

        if (selectedType === 'type2' && !optionsContainer.classList.contains('hidden')) {
            totalPrice += parseInt(optionSelect.value, 10);
        }

        if (selectedType === 'type3' && !propertyContainer.classList.contains('hidden')) {
            if (propertyCheckbox.checked) {
                totalPrice += parseInt(propertyCheckbox.value, 10);
            }
        }

        const finalCost = totalPrice * quantity;
        resultDisplay.textContent = `Итого: ${finalCost} руб.`;
    }

    radioButtons.forEach(radio => {
        radio.addEventListener('change', () => {
            updateVisibility();
            calculateTotal();
        });
    });

    quantityInput.addEventListener('input', calculateTotal);
    optionSelect.addEventListener('change', calculateTotal);
    propertyCheckbox.addEventListener('change', calculateTotal);

    updateVisibility();
    calculateTotal();
});
