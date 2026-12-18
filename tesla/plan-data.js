// Єдине місце, звідки планувальник бере дані. Зараз це демо-заглушки;
// згодом тут буде Tesla Fleet API (заряд авто, зарядні станції) і маршрут через OSRM.
// Решта коду звертається лише до PlanData, тож заміна не зачепить екран і логіку.
var PlanData = (function () {
  'use strict';
  function later(fn) { return new Promise(function (resolve) { setTimeout(function () { resolve(fn()); }, 150); }); }

  var FRA = { name: 'Frankfurt', lat: 50.1109, lon: 8.6821 };
  var TRIPS = [
    { id: 'fra-ber', from: FRA, to: { name: 'Berlin', lat: 52.5200, lon: 13.4050 }, distKm: 550, durMin: 320 },
    { id: 'fra-muc', from: FRA, to: { name: 'München', lat: 48.1351, lon: 11.5820 }, distKm: 395, durMin: 235 },
    { id: 'fra-ham', from: FRA, to: { name: 'Hamburg', lat: 53.5511, lon: 9.9937 }, distKm: 495, durMin: 290 }
  ];

  // Координати наближені й вигадані для демо. Формат: [id, назва, оператор, широта, довгота, кВт, місць, tesla, км, об'їзд хв]
  var SITES = {
    'fra-ber': [
      ['b1', 'Gießen', 'Ionity', 50.60, 8.70, 350, 8, false, 62, 3],
      ['b2', 'Alsfeld', 'Tesla', 50.75, 9.27, 250, 16, true, 112, 2],
      ['b3', 'Bad Hersfeld', 'Tesla', 50.87, 9.70, 250, 20, true, 150, 2],
      ['b4', 'Kassel', 'EnBW', 51.32, 9.48, 300, 10, false, 205, 4],
      ['b5', 'Göttingen', 'Tesla', 51.53, 9.93, 250, 24, true, 255, 1],
      ['b6', 'Hildesheim', 'Aral pulse', 52.15, 9.95, 150, 6, false, 315, 5],
      ['b7', 'Braunschweig', 'Tesla', 52.27, 10.52, 250, 16, true, 365, 3],
      ['b8', 'Magdeburg', 'Ionity', 52.13, 11.63, 350, 12, false, 425, 2],
      ['b9', 'Brandenburg', 'Tesla', 52.41, 12.55, 250, 12, true, 490, 4]
    ],
    'fra-muc': [
      ['m1', 'Darmstadt', 'EnBW', 49.87, 8.65, 200, 8, false, 35, 3],
      ['m2', 'Wertheim', 'Tesla', 49.76, 9.52, 250, 12, true, 100, 2],
      ['m3', 'Würzburg', 'Tesla', 49.79, 9.95, 250, 20, true, 140, 1],
      ['m4', 'Feuchtwangen', 'Ionity', 49.17, 10.33, 350, 8, false, 195, 4],
      ['m5', 'Ansbach', 'Aral pulse', 49.30, 10.57, 150, 6, false, 245, 5],
      ['m6', 'Nürnberg Süd', 'Tesla', 49.38, 11.10, 250, 24, true, 280, 2],
      ['m7', 'Ingolstadt', 'Tesla', 48.77, 11.42, 250, 16, true, 330, 3],
      ['m8', 'Allershausen', 'EnBW', 48.43, 11.58, 300, 10, false, 365, 3]
    ],
    'fra-ham': [
      ['h1', 'Gießen Nord', 'Tesla', 50.62, 8.67, 250, 12, true, 60, 2],
      ['h2', 'Alsfeld', 'EnBW', 50.75, 9.27, 200, 8, false, 112, 3],
      ['h3', 'Kassel Ost', 'Tesla', 51.30, 9.55, 250, 20, true, 175, 1],
      ['h4', 'Göttingen', 'Ionity', 51.53, 9.93, 350, 8, false, 225, 4],
      ['h5', 'Northeim', 'Tesla', 51.70, 9.98, 250, 12, true, 262, 2],
      ['h6', 'Hannover Süd', 'Aral pulse', 52.33, 9.80, 150, 6, false, 325, 5],
      ['h7', 'Hannover Nord', 'Tesla', 52.50, 9.75, 250, 16, true, 350, 3],
      ['h8', 'Soltau', 'Tesla', 52.98, 9.83, 250, 12, true, 410, 2],
      ['h9', 'Hamburg Süd', 'Ionity', 53.40, 9.98, 350, 10, false, 470, 6]
    ]
  };

  return {
    MOCK: true,
    trips: function () { return later(function () { return TRIPS.slice(); }); },
    chargers: function (tripId) {
      return later(function () {
        return (SITES[tripId] || []).map(function (r) {
          var tesla = r[7];
          return { id: r[0], title: (tesla ? 'Supercharger ' : r[2] + ' ') + r[1], operator: r[2], lat: r[3], lon: r[4], kw: r[5], stalls: r[6], tesla: tesla, km: r[8], detourMin: r[9] };
        });
      });
    },
    // soc прийде з Fleet API (vehicle_data); null означає, що користувач вводить заряд сам
    car: function () { return later(function () { return { name: 'Model Y Long Range', kwh: 75, whkm: 190, soc: null }; }); }
  };
})();
