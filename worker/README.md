# Проксі до Tesla Fleet API

Маленький Cloudflare Worker для планувальника зарядок (`tesla/chargeplan.html`). Браузер авто не може сам ходити в Fleet API
(потрібні секрет застосунку й токени), тому це робить Worker: тримає токени, віддає сторінці заряд і позицію авто (`GET /car`)
та надсилає точку в навігацію авто (`POST /nav`). Один власник, одне авто, регіон EU. Токени лежать у Durable Object
і назовні не віддаються. Запити сторінки захищені ключем власника (`Authorization: Bearer …`), CORS дозволено лише для
`ALLOWED_ORIGIN`.

## Що треба зробити власнику

1. **Акаунт розробника.** На <https://developer.tesla.com> створи застосунок. Потрібна банківська картка: постав низький
   ліміт витрат. Назва застосунку не може містити слово «Tesla». Scopes: `openid`, `offline_access`, `vehicle_device_data`,
   `vehicle_location`, `vehicle_cmds`. Allowed origin: адреса сторінки, що віддає публічний ключ (див. п. 2).
   Redirect URI: `https://<адреса-worker>/auth/callback`.
2. **Пара ключів.** Згенеруй локально, приватний ключ тримай ПОЗА репозиторієм:

   ```sh
   openssl ecparam -name prime256v1 -genkey -noout -out tesla-private.pem
   openssl ec -in tesla-private.pem -pubout -out com.tesla.3p.public-key.pem
   ```

   Публічний ключ має лежати за адресою `https://<домен застосунку>/.well-known/appspecific/com.tesla.3p.public-key.pem`.
   НЕ ПЕРЕВІРЕНО, чи Tesla приймає домен `*.github.io` або `*.workers.dev`. GitHub Pages не віддає теки з крапкою,
   доки в корені репозиторію немає порожнього файлу `.nojekyll`. Найнадійніший варіант: власний домен.
3. **Партнерський акаунт у регіоні EU.** Спершу токен `client_credentials`, потім реєстрація (значення в `<…>` підстав свої):

   ```sh
   curl -s -X POST https://fleet-auth.prd.vn.cloud.tesla.com/oauth2/v3/token \
     --data-urlencode grant_type=client_credentials \
     --data-urlencode client_id=<CLIENT_ID> --data-urlencode client_secret=<CLIENT_SECRET> \
     --data-urlencode scope='openid vehicle_device_data vehicle_location vehicle_cmds' \
     --data-urlencode audience=https://fleet-api.prd.eu.vn.cloud.tesla.com
   curl -s -X POST https://fleet-api.prd.eu.vn.cloud.tesla.com/api/1/partner_accounts \
     -H 'Authorization: Bearer <ТОКЕН_З_ПОПЕРЕДНЬОЇ_КОМАНДИ>' -H 'Content-Type: application/json' \
     -d '{"domain":"<домен застосунку>"}'
   ```
4. **Деплой.** У теці `worker/` впиши в `wrangler.toml` свої `TESLA_CLIENT_ID`, `VIN`, `REDIRECT_URI`, потім:

   ```sh
   wrangler deploy
   wrangler secret put TESLA_CLIENT_SECRET
   openssl rand -hex 24        # це і буде ключ власника
   wrangler secret put OWNER_KEY
   ```

   Секрети не записуй у файли. Конфіг використовує новий синтаксис `[exports.TokenStore]` (клас Durable Object на SQLite,
   єдиний варіант на безкоштовному плані). Якщо `wrangler` скаржиться на `exports`, онови його (`npm i -g wrangler@latest`)
   або заміни блок на старий: `[[migrations]]`, `tag = "v1"`, `new_sqlite_classes = ["TokenStore"]`.
5. **Прив'язка акаунта.** Один раз відкрий `https://<адреса-worker>/auth/start`, введи ключ власника й увійди в Tesla.
6. **В авто.** «Планувальник зарядок» → «Tesla» → адреса Worker (`https://…`) і ключ → «Під'єднати».

Також треба додати публічний ключ як virtual key на авто (`https://tesla.com/_ak/<домен застосунку>`, відкрити з телефона біля авто),
інакше команди можуть не працювати.

## Вартість

Читання даних: $0,002 за запит, команда: $0,001. Щомісяця діє кредит $10. Платними є всі відповіді з кодом нижче 500,
зокрема 4xx. Тому Worker нічого не повторює в циклі, кешує `/car` на 30 с, а сторінка питає авто лише за дією
користувача, не за таймером.

## Відомі обмеження

- Надсилання зупинки використовує `navigation_request` як «поділитися текстом» (`share_ext_content_raw`). НА СПРАВЖНЬОМУ АВТО
  НЕ ПЕРЕВІРЕНО, формат тексту може знадобитися змінити (функція `navText` у `src/index.js`).
- Команда може ЗАМІНИТИ поточну ціль навігації, а не додати проміжну зупинку.
- Для багатьох сучасних авто Tesla вимагає підписані команди (Vehicle Command Protocol). Звичайний REST-виклик може
  відхилитися; тоді потрібен окремий HTTP-проксі Tesla `vehicle-command`. Це теж не перевірено.
- Запит позиції показує в авто значок передачі геолокації.
- Авто «спить»: тоді Tesla відповідає 408, сторінка показує «Авто не на зв'язку».

## Перевірка на справжньому авто

- [ ] `/auth/start` проходить, у кінці «Готово».
- [ ] `/car` віддає заряд і позицію, що збігаються з екраном авто.
- [ ] Заряд збігається з `usable_battery_level` (не `battery_level`).
- [ ] Коли в авто активна навігація, у `dest` є назва й координати.
- [ ] Авто «спить»: відповідь `online: false`, без помилки.
- [ ] «В авто» на рядку зупинки: точка з'являється в навігації.
- [ ] Що саме відбувається з поточною ціллю: замінюється чи додається.
- [ ] Чи треба підписувати команди.
- [ ] Через кілька годин `/car` досі працює (refresh-токен оновлюється).
- [ ] У панелі Tesla ціна відповідає очікуванню.

## Локальний тест

```sh
/opt/homebrew/bin/node worker/test.mjs
```

Тест без залежностей: підміняє `cloudflare:workers` заглушкою (loader hook), а Durable Object і Tesla — фальшивими.
