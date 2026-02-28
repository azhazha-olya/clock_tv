(function () {
    'use strict';

    function startClock() {
        // Создаем элемент часов
        var clockEntry = $('<div class="lampa-clock">00:00</div>');
        
        // Стили (можно вынести в отдельный css файл или добавить так)
        clockEntry.css({
            position: 'absolute',
            top: '20px',
            right: '20px',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#fff',
            zIndex: '100',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
        });

        $('body').append(clockEntry);

        // Функция обновления времени
        function update() {
            var date = new Date();
            var hours = date.getHours().toString().padStart(2, '0');
            var mins = date.getMinutes().toString().padStart(2, '0');
            clockEntry.text(hours + ':' + mins);
        }

        setInterval(update, 10000); // Обновляем каждые 10 секунд
        update();
    }

    // Ждем готовности приложения
    if (window.appready) startClock();
    else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type == 'ready') startClock();
        });
    }
})();
