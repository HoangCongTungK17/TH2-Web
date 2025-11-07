// src/components/ResultTable.jsx
import React, { useState, useEffect } from 'react'; // Import Hooks

// BƯỚC 4, 6, 7: COMPONENT BẢNG KẾT QUẢ
function ResultTable({ keyword, user, onAdded }) {
    // Thay React.useState/useEffect bằng useState/useEffect
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);

    // BƯỚC 4.2: Tải dữ liệu 1 lần
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => {
                setUsers(data);
                setLoading(false);
            });
    }, []);

    // BƯỚC 5.4: Lắng nghe prop 'user'
    useEffect(() => {
        if (user) {
            setUsers((prev) => [...prev, { ...user, id: prev.length + 1 }]);
            onAdded();
        }
    }, [user]);

    // BƯỚC 4.4: Lọc danh sách
    const filteredUsers = users.filter(
        (u) =>
            u.name.toLowerCase().includes(keyword.toLowerCase()) ||
            u.username.toLowerCase().includes(keyword.toLowerCase())
    );

    // BƯỚC 7.2: Hàm xóa
    function removeUser(id) {
        if (window.confirm("Bạn có chắc muốn xóa người dùng này?")) {
            setUsers((prev) => prev.filter((u) => u.id !== id));
        }
    }

    // BƯỚC 6.3: Hàm kích hoạt Sửa
    function editUser(user) {
        setEditing({ ...user, address: { ...user.address } });
    }

    // BƯỚC 6.4: Xử lý thay đổi form Sửa
    const handleEditChange = (key, value) => {
        if (key === "city") {
            setEditing(prev => ({
                ...prev,
                address: { ...prev.address, city: value }
            }));
        } else {
            setEditing(prev => ({ ...prev, [key]: value }));
        }
    };
    
    // BƯỚC 6.5: Lưu
    function saveUser() {
        setUsers(prev => prev.map(u => u.id === editing.id ? editing : u));
        setEditing(null);
    }
    
    if (loading) return <p>Đang tải dữ liệu...</p>;

    return (
        <div className="table-container">
            <table>
                {/* ... (Phần <thead> ... </thead> giống hệt) ... */}
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUsers.map((u) => (
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.name}</td>
                            <td>{u.username}</td>
                            <td>{u.email}</td>
                            <td>{u.address.city}</td>
                            <td>
                                <button className="btn-edit" onClick={() => editUser(u)}>Sửa</button>
                                <button className="btn-delete" onClick={() => removeUser(u.id)}>Xóa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Modal Form Sửa (BƯỚC 6 & 8) */}
            {editing && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h4>Chỉnh sửa người dùng (ID: {editing.id})</h4>
                        
                        <label htmlFor="name">Name:</label>
                        <input id="name" type="text" value={editing.name} 
                            onChange={(e) => handleEditChange("name", e.target.value)} />
                        
                        {/* ... (Các trường input khác cho username, email, city) ... */}
                        <label htmlFor="username">Username:</label>
                        <input id="username" type="text" value={editing.username} 
                            onChange={(e) => handleEditChange("username", e.target.value)} />
                        
                        <label htmlFor="email">Email:</label>
                        <input id="email" type="email" value={editing.email} 
                            onChange={(e) => handleEditChange("email", e.target.value)} />
                        
                        <label htmlFor="city">City:</label>
                        <input id="city" type="text" value={editing.address.city} 
                            onChange={(e) => handleEditChange("city", e.target.value)} />

                        <div className="modal-actions">
                            <button onClick={saveUser}>Lưu</button>
                            <button className="btn-cancel" onClick={() => setEditing(null)}>Hủy</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ResultTable;