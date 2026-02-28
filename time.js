(function () {
    'use strict';

    function startClock() {
        if ($('.lampa-clock-widget').length) return;

        var clockEntry = $(
            '<div class="lampa-clock-widget">' +
                '<span class="lampa-clock-label"></span>' +
                '<span class="lampa-clock-value">00:00</span>' +
            '</div>'
        );

        clockEntry.css({
            position: 'fixed',
            top: '26px',
            left: '28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '4px',
            color: '#ffffff',
            zIndex: '100',
            fontFamily: '"SF Pro Display", "Segoe UI", "Helvetica Neue", Arial, sans-serif'
        });

        clockEntry.find('.lampa-clock-label').css({
            fontSize: '0.92rem',
            fontWeight: '600',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.82)',
            textShadow: '0 1px 8px rgba(0,0,0,0.18)'
        });

        clockEntry.find('.lampa-clock-value').css({
            fontSize: '3.2rem',
            lineHeight: '0.95',
            fontWeight: '500',
            letterSpacing: '0.03em',
            color: 'rgba(255,255,255,0.82)',
            textShadow: '0 2px 14px rgba(0,0,0,0.22)'
        });

        $('body').append(clockEntry);

        function update() {
            var date = new Date();
            var hours = date.getHours().toString().padStart(2, '0');
            var mins = date.getMinutes().toString().padStart(2, '0');
            var dateText = date.toLocaleDateString('ru-RU', {
                weekday: 'short',
                day: 'numeric'
            }).replace('.', '');

            clockEntry.find('.lampa-clock-label').text(dateText);
            clockEntry.find('.lampa-clock-value').text(hours + ':' + mins);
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
