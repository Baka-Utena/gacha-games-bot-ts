###### Документация

###### Разворачивание на сервере
Директория с ботом на сервере: 
`opt/gachabot_ts`

Директория со службой бота:
`/lib/systemd/system/`

Служба бота:
`gachabot_ts.service`

Установка службы:
`systemctl enable gachabot_ts`

Запуск службы:
`systemctl start gachabot_ts`

Остановка
`systemctl stop gachabot_ts`

Перезапуск
`systemctl restart gachabot_ts`

Проверка состояния бота
`systemctl status gachabot_ts`
