# Домашнє завдання до Теми Поведінкові патерни: Шаблонний метод та Ітератор

## Структура проєкту

```text
src/
  data/
    UserData.ts
  exporters/
    DataExporter.ts
    CsvExporter.ts
    JsonExporter.ts
    XmlExporter.ts
  iterators/
    CsvIterator.ts
    JsonIterator.ts
    XmlIterator.ts
  main.ts
  main-iterate.ts
```

## Запуск

```bash
npm install
npx ts-node ./src/main.ts
npx ts-node ./src/main-iterate.ts
```

## Шаблонний метод

Патерн реалізовано в базовому класі `DataExporter`. Метод `export()` визначає фіксований алгоритм:

```text
load -> transform -> beforeRender -> render -> afterRender -> save
```

Класи `CsvExporter`, `JsonExporter` та `XmlExporter` реалізують власне форматування в `render()` і збереження у `save()`. Для додавання нового формату потрібно створити новий підклас `DataExporter` і реалізувати ці два методи.

## Ітератор

Класи `CsvIterator`, `JsonIterator` та `XmlIterator` читають готові файли з `dist/`, парсять дані у `UserData[]` і підтримують обхід через `for...of`.
