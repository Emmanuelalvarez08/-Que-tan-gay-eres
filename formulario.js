function calcularPorcentaje() {
    const form = document.getElementById('quizForm');
    const questions = form.querySelectorAll('.question');
    let yesCount = 0;

    for (let i = 0; i < questions.length; i++) {
        const radios = questions[i].querySelectorAll('input[type="radio"]');
        for (let radio of radios) {
            if (radio.checked && radio.value === 'si') {
                yesCount++;
                break;
            }
        }
    }

    const percentage = (yesCount / 5) * 100;
    document.getElementById('porcentaje').textContent = percentage;
    document.getElementById('resultado').style.display = 'block';
}
