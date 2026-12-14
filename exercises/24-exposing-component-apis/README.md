# Exercise 24 — Exposing Component APIs

## Завдання
Реалізувати публічний метод clear() компонента
Form, який дозволяє скидати значення полів
форми з батьківського компонента.

## Опрацьовані теми
- React Refs
- useRef Hook
- useImperativeHandle Hook
- forwardRef
- Component API
- Form Reset
- Component Encapsulation

## Результат
Реалізовано публічний метод clear() за допомогою
React.useImperativeHandle, який викликає
вбудований метод reset() HTML-форми.
Батьківський компонент App може очищувати
форму через переданий ref.