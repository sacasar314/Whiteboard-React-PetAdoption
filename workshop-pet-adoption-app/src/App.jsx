import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [pets, setPets] = useState([]);
  const [adoptedCount, setAdoptedCount] = useState(0);
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState('');

  useEffect(() => {
    setTimeout(() => {
      setPets([
        { id: 1, name: 'Milo', type: 'Dog' }, 
        { id: 2, name: 'Luna', type: 'Cat' }, 
        { id: 3, name: 'Buddy', type: 'Dog' },
        { id: 4, name: 'Oliver', type: 'Rabbit' }
      ]);
    }, 1000);
  }, []);

  return (
    <div className='container'>
      <h1>Adopt a Pet</h1>
      <h2>Total Pets Adopted: {adoptedCount}</h2>
      {pets.length === 0 ? (
        <p>Loading pets...</p>) : (
          <ul>
            {pets.map((pet) => (
              <li key={pet.id}>
                {pet.name} - {pet.type}
                <button onClick={() => setAdoptedCount(adoptedCount + 1)}>Adopt</button>
              </li>
            ))}
          </ul>
        )
      }

      <form onSubmit={(e) => {
        e.preventDefault();
        if (!newName.trim() || !newType.trim()) return;

        const newPet = { id: Date.now(), name: newName.trim(), type: newType.trim() };
        setPets([...pets, newPet]);
        setNewName('');
        setNewType('');
      }
      }>
        <input
          type="text"
          placeholder="New Pet Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="text"
          placeholder="New Pet Type"
          value={newType}
          onChange={(e) => setNewType(e.target.value)}
        />
        <button type="submit">Add New Pet</button>
      </form>
    </div>
  );
}

export default App;