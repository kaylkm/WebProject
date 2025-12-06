# Вебсайт для дописів

## Підготовка до запуску

Створюємо базу даних з приблизно таким кодом:
```SQL
CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  author VARCHAR(120) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

Та встановлюємо дані в файлі `.env` шаблон для якого знаходиться в [`.env.template`](.env.template).

---
## Запуск

Виконуємо дві команди:
```bash
npm install
npm run start
```

Після цього сайт має знаходитись в http://localhost:3000

