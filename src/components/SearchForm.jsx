// src/components/SearchForm.jsx
import React from 'react';

// BƯỚC 3: COMPONENT TÌM KIẾM
function SearchForm({ onChangeValue }) {
    return (
        <div className="search-form">
            <input
                type="text"
                placeholder="Tìm theo tên (name) hoặc username"
                onChange={(e) => onChangeValue(e.target.value)}
            />
        </div>
    );
}

export default SearchForm;