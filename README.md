# Counter App

A simple React counter application built with Vite and React Hooks to learn the concept of `useState`.

## 📋 About This Project

This is a beginner-friendly React application that demonstrates the use of the **useState Hook** - one of the most fundamental React hooks for managing component state. The app provides an interactive counter with increment and decrement functionality.

## ✨ Features

- **Increment Button**: Increases the counter value (max limit: 20)
- **Decrement Button**: Decreases the counter value (min limit: 0)
- **Counter Display**: Shows the current counter value in real-time
- **Boundary Checks**: Prevents counter from going below 0 or above 20

## 🛠️ Technologies Used

- **React 18**: UI library
- **Vite**: Fast build tool and development server
- **ES6+**: Modern JavaScript syntax
- **CSS**: Basic styling

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd Counter
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173` (or the URL shown in your terminal)

## 📚 React Concepts Covered

### useState Hook
The `useState` hook is used to add state management to functional components:

```javascript
const [count, setCount] = useState(5)
```

- **count**: The current state value (initialized to 5)
- **setCount**: Function to update the state
- **useState(5)**: Hook that initializes the state with value 5

### State Updates
- Clicking "Increase Value" calls `addValue()` which updates state using `setCount(count + 1)`
- Clicking "Decrease Value" calls `removeValue()` which updates state using `setCount(count - 1)`
- React automatically re-renders the component when state changes

## 📝 Code Structure

### App.jsx
- **State Management**: Uses `useState` to manage the counter value
- **addValue()**: Increments counter if less than 20
- **removeValue()**: Decrements counter if greater than 0
- **JSX Template**: Renders the UI with counter display and buttons

## 💡 Learning Points

1. **Hooks**: Introduction to React hooks and useState specifically
2. **State Management**: How to manage and update component state
3. **Event Handling**: Handling button click events with onClick handlers
4. **Conditional Logic**: Using if statements to enforce boundaries
5. **Re-rendering**: Understanding how React re-renders when state changes

## 🎯 Next Steps to Extend

- Add localStorage to persist counter value across page refreshes
- Use `useEffect` hook for side effects
- Create custom hooks to encapsulate counter logic
- Add CSS animations for button clicks
- Use `useContext` to share state with multiple components
- Add keyboard shortcuts for increment/decrement

## 📄 License

This project is created for learning purposes.

---

**Happy Learning! 🚀**
