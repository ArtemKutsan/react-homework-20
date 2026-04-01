import './App.css';
import UserList from './components/UserList';

function App() {
  return (
    <main className="py-8">
      <div className="container max-w-4xl prose">
        <h1>React Homework 20</h1>

        <h2>Список пользователей</h2>
        <UserList />
      </div>
    </main>
  );
}

export default App;
