(function () {
    'use strict';

    function startClock() {
        if ($('.lampa-clock-widget').length) return;

        var clockEntry = $(
            '<div class="lampa-clock-widget">' +
                '<span class="lampa-clock-label">TIME</span>' +
                '<span class="lampa-clock-value">00:00</span>' +
            '</div>'
        );

        clockEntry.css({
            position: 'fixed',
            top: '24px',
            right: '24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '2px',
            padding: '14px 18px 12px',
            minWidth: '150px',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, rgba(22,28,36,0.92), rgba(45,58,72,0.78))',
            border: '1px solid rgba(255,255,255,0.14)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.28)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            color: '#ffffff',
            zIndex: '100',
            fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif'
        });

        clockEntry.find('.lampa-clock-label').css({
            fontSize: '0.7rem',
            fontWeight: '600',
            letterSpacing: '0.22em',
            color: 'rgba(255,255,255,0.62)'
        });

        clockEntry.find('.lampa-clock-value').css({
            fontSize: '2.6rem',
            lineHeight: '1',
            fontWeight: '700',
            letterSpacing: '0.04em',
            textShadow: '0 3px 12px rgba(0,0,0,0.28)'
        });

        $('body').append(clockEntry);

        function update() {
            var date = new Date();
            var hours = date.getHours().toString().padStart(2, '0');
            var mins = date.getMinutes().toString().padStart(2, '0');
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
