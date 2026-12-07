document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault(); // Останавливает перезагрузку страницы
    alert('Ваше сообщение отправлено! Мы свяжемся с вами.');
});