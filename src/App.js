import './App.css';
import Greeting from './Greeting.js'; // импортируем наш компонент
import UserCard from './UserCard.js';
import TaskList from './TaskList';
function App() {
  return (
    <div className="App">
      {/* Компонент из предыдущего примера */}
      <Greeting />

      {/* Используем UserCard и передаём ему props */}
      <UserCard
        name="Иван Иванов"
        role="Администратор"
        avatarUrl="https://encrypted-tbn0.gstatic.com/images?
q=tbn:ANd9GcRfVMhpKmVy_-iwfRLAiNiaDslMa-2oEz7KTw&s"
        isOnline={true}
      />

      <TaskList />
    </div>
  );
}
export default App;