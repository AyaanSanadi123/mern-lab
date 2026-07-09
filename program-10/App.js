import React, { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);

  // useEffect to fetch data from the REST API on component mount
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUsers(data))
      .catch(error => console.error("Error fetching data:", error));
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>User List from REST API</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <li key={user.id} style={{ marginBottom: '5px' }}>
              <strong>{user.name}</strong> - {user.email}
            </li>
          ))}
          {/* Note: The manual shows a simple list, but you can also use a table */}
        </tbody>
      </table>
      
      <h3>Simplified List (as per manual):</h3>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} - {user.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
