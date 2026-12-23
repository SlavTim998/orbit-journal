# Orbit — Student Journal

[Open Orbit](https://slavtim998.github.io/orbit-journal/)

A bilingual journal for grades, assignments, schedules, attendance and notes.

## Sign in

Create an account with an email address and a unique password of at least 12 characters. Email is an identifier only. There is no email verification or password recovery. Store the password safely. Sign in again after reloading or closing the tab.

If you used the local version, check the option to move your previous browser journal when registering, or move it later in Settings. Only migrate your own data. Without migration, an old unencrypted browser copy stays on that device. New accounts start with sample entries. You can clear them in Settings.

Changes sync to the account on save. Reopen the journal to see changes made elsewhere. If another tab saves first, download a backup of any unsaved changes before signing in again. JSON backups are unencrypted and should stay private.

## Как начать

Нажмите **Русский**, затем **Зарегистрироваться**. Используйте адрес почты и уникальный пароль от 12 символов. Почта служит логином. Подтверждения адреса и восстановления пароля нет. После перезагрузки страницы нужно войти снова.

Если вы пользовались прежней версией, отметьте перенос записей при регистрации или перенесите дневник в настройках. Без переноса старая незашифрованная копия остаётся в этом браузере. Переносите только свои записи. Примеры можно удалить в настройках. Скачанные резервные копии не зашифрованы.

## Hosting

GitHub Pages serves the HTML, CSS, JS and SVG files from the root of main. The public web client uses a separate HTTPS Worker and D1 binding named DB. The server directory contains the API source and initial database migration for reference. Publishing the static frontend does not deploy the Worker. The production Worker also embeds the same client files for same-origin visits.

The browser uses Web Crypto to derive separate data encryption and access keys from the password and account salt. The service stores an email digest, salt, access verifier, encrypted journal and revision. The key stays in memory while the journal is open. Do not commit credentials, private journal entries or backup files.
