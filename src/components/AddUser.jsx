// src/components/AddUser.jsx
import React, { useState } from 'react'; // Import 'useState'

// BƯỚC 5: COMPONENT THÊM NGƯỜI DÙNG
function AddUser({ onAdd }) {
    // Thay 'React.useState' bằng 'useState'
    const [adding, setAdding] = useState(false);
    const [user, setUser] = useState({
        name: "", username: "", email: "",
        address: { street: "", suite: "", city: "" },
        phone: "", website: ""
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        if (["street", "suite", "city"].includes(id)) {
            setUser({ ...user, address: { ...user.address, [id]: value } });
        } else {
            setUser({ ...user, [id]: value });
        }
    };

    const handleAdd = () => {
        if (user.name === "" || user.username === "") {
            alert("Vui lòng nhập Name và Username!");
            return;
        }
        onAdd(user);
        setUser({ name: "", username: "", email: "", address: { street: "", suite: "", city: "" }, phone: "", website: "" });
        setAdding(false);
    };

    return (
        <div className="add-user-container">
            <button onClick={() => setAdding(true)}>Thêm Người Dùng Mới</button>
            
            {adding && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h4>Thêm người dùng mới</h4>
                        
                        <label htmlFor="name">Name:</label>
                        <input id="name" type="text" value={user.name} onChange={handleChange} />
                        
                        <label htmlFor="username">Username:</label>
                        <input id="username" type="text" value={user.username} onChange={handleChange} />
                        
                        <label htmlFor="email">Email:</label>
                        <input id="email" type="email" value={user.email} onChange={handleChange} />
                        
                        <label htmlFor="city">City:</label>
                        <input id="city" type="text" value={user.address.city} onChange={handleChange} />

                        <div className="modal-actions">
                            <button onClick={handleAdd}>Lưu</button>
                            <button className="btn-cancel" onClick={() => setAdding(false)}>Hủy</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AddUser;