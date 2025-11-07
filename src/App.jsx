// src/App.jsx
import React, { useState } from 'react';

// Import các component con
import SearchForm from './components/SearchForm';
import AddUser from './components/AddUser';
import ResultTable from './components/ResultTable';

// BƯỚC 1.4 & 2: COMPONENT GỐC (APP)
function App() {
    // BƯỚC 2.2: Quản lý state tập trung
    const [kw, setKeyword] = useState("");
    const [newUser, setNewUser] = useState(null);

    return (
        <div className="app-container">
            <h1>Quản lý người dùng</h1>
            
            {/* Truyền props (hàm) xuống component con */}
            <AddUser onAdd={setNewUser} />
            <SearchForm onChangeValue={setKeyword} />
            
            <hr/>
            
            {/* Truyền props (state) xuống component con */}
            <ResultTable
                keyword={kw}
                user={newUser}
                onAdded={() => setNewUser(null)} 
            />
        </div>
    );
}

export default App;